import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  classifyLobbyEventVersion,
  clearGuestToken,
  createAndPersistPlayerId,
  getOrCreatePlayerId,
  isEphemeralSession,
  markEphemeralSession,
  pendingUndoForSession,
  persistGuestToken,
  persistPlayerName,
  readGuestToken,
  readPlayerName,
  persistRoomSession,
  resolveRoomErrorMessage,
  buildRoomMessages,
  GUEST_TOKEN_STORAGE_KEY,
  PLAYER_ID_STORAGE_KEY,
  PLAYER_NAME_STORAGE_KEY
} from "./room-state-utils";
import { dictionaries } from "../../i18n/dictionaries";

describe("undo timeout resynchronization", () => {
  const session = { playerId: "target", playerName: "Target", roomCode: "ROOM01" };
  const room = {
    playerId: "target",
    role: "player",
    seat: "white",
    snapshot: {
      code: "ROOM01",
      status: "playing",
      undoRequest: {
        id: "ROOM01-1-undo-1", requestedAt: 200, expiresAt: 10_200,
        moveSeq: 1, requesterSeat: "black", targetSeat: "white"
      }
    }
  } as const;

  it("identifies only the responding seat's active decision", () => {
    expect(pendingUndoForSession(room, session)).toBe("ROOM01-1-undo-1");
    expect(pendingUndoForSession({ ...room, seat: "black" }, session)).toBeNull();
    expect(pendingUndoForSession({ ...room, role: "spectator", seat: null }, session)).toBeNull();
  });

  it("does not restore an earlier tab, room or identity", () => {
    expect(pendingUndoForSession(room, { ...session, roomCode: "ROOM02" })).toBeNull();
    expect(pendingUndoForSession(room, { ...session, playerId: "other" })).toBeNull();
    expect(pendingUndoForSession(room, null)).toBeNull();
    expect(pendingUndoForSession(null, session)).toBeNull();
  });

  it("discards a stale response after the request or game ended", () => {
    const snapshot = { ...room.snapshot, undoRequest: null };
    expect(pendingUndoForSession({ ...room, snapshot }, session)).toBeNull();
    expect(pendingUndoForSession({ ...room, snapshot: { ...room.snapshot, status: "finished" } }, session)).toBeNull();
  });
});

describe("lobby event versions", () => {
  it("ignores old updates and resyncs after a missed room change", () => {
    expect(classifyLobbyEventVersion(null, 1)).toBe("resync");
    expect(classifyLobbyEventVersion(4, 4)).toBe("ignore");
    expect(classifyLobbyEventVersion(4, 3)).toBe("ignore");
    expect(classifyLobbyEventVersion(4, 5)).toBe("apply");
    expect(classifyLobbyEventVersion(4, 6)).toBe("resync");
  });
});

class MemoryStorage implements Storage {
  private items = new Map<string, string>();

  get length(): number {
    return this.items.size;
  }

  clear(): void {
    this.items.clear();
  }

  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }

  key(index: number): string | null {
    return Array.from(this.items.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.items.delete(key);
  }

  setItem(key: string, value: string): void {
    this.items.set(key, String(value));
  }
}

describe("room-state-utils client storage & ephemeral tab isolation", () => {
  let mockLocalStorage: MemoryStorage;
  let mockSessionStorage: MemoryStorage;

  beforeEach(() => {
    mockLocalStorage = new MemoryStorage();
    mockSessionStorage = new MemoryStorage();

    Object.defineProperty(globalThis, "window", {
      value: {
        localStorage: mockLocalStorage,
        sessionStorage: mockSessionStorage,
        location: { href: "http://localhost:3000", search: "" },
        history: { replaceState: () => {}, state: null }
      },
      writable: true,
      configurable: true
    });
  });

  afterEach(() => {
    mockLocalStorage.clear();
    mockSessionStorage.clear();
  });

  it("persists guest tokens to both localStorage and sessionStorage for primary identities", () => {
    persistGuestToken("tok-primary-123");

    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe("tok-primary-123");
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe("tok-primary-123");
    expect(readGuestToken()).toBe("tok-primary-123");
  });

  it("restricts guest tokens to sessionStorage when ephemeralOnly is true", () => {
    mockLocalStorage.setItem(GUEST_TOKEN_STORAGE_KEY, "tok-primary-stable");

    persistGuestToken("tok-avatar-ephemeral", { ephemeralOnly: true });

    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe("tok-avatar-ephemeral");
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe("tok-primary-stable");
  });

  it("reads sessionStorage token with priority over localStorage, and removes dead room session fallback", () => {
    // Both storages have tokens: sessionStorage takes precedence
    mockLocalStorage.setItem(GUEST_TOKEN_STORAGE_KEY, "tok-primary");
    mockSessionStorage.setItem(GUEST_TOKEN_STORAGE_KEY, "tok-avatar");
    expect(readGuestToken()).toBe("tok-avatar");

    // When sessionStorage is empty: falls back to localStorage primary token
    mockSessionStorage.clear();
    expect(readGuestToken()).toBe("tok-primary");

    // When both are empty: does NOT resurrect dead token from readRoomSession
    mockLocalStorage.clear();
    persistRoomSession({
      guestToken: "dead-token-in-session",
      playerId: "p1",
      playerName: "Name",
      roomCode: "ABCD"
    });
    expect(readGuestToken()).toBeNull();
  });

  it("clears guest token from localStorage on normal clear, but only sessionStorage on ephemeral clear", () => {
    mockLocalStorage.setItem(GUEST_TOKEN_STORAGE_KEY, "tok-primary");
    mockSessionStorage.setItem(GUEST_TOKEN_STORAGE_KEY, "tok-avatar");

    // Ephemeral clear
    clearGuestToken({ ephemeralOnly: true });
    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBeNull();
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe("tok-primary");

    // Primary clear
    clearGuestToken();
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBeNull();
  });

  it("manages player ID with long-term persistence and ephemeral protection", () => {
    const primaryId = createAndPersistPlayerId();
    expect(mockLocalStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(primaryId);
    expect(mockSessionStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(primaryId);

    // Ephemeral creation
    const avatarId = createAndPersistPlayerId({ ephemeralOnly: true });
    expect(mockSessionStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(avatarId);
    // localStorage remains the primaryId!
    expect(mockLocalStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(primaryId);

    // getOrCreatePlayerId with ephemeral protection does not upgrade avatarId to localStorage
    const retrievedId = getOrCreatePlayerId({ ephemeralOnly: true });
    expect(retrievedId).toBe(avatarId);
    expect(mockLocalStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(primaryId);
  });

  it("seals all localStorage leaks when the tab is marked as an ephemeral session (P2-1 Integration Gate)", () => {
    // 1. Initial baseline: Tab 1 sets up primary persistent guest identity
    const primaryToken = "tok-device-primary-guid";
    const primaryPlayerId = "pid-device-primary-uuid";
    const primaryPlayerName = "Device Owner";

    mockLocalStorage.setItem(GUEST_TOKEN_STORAGE_KEY, primaryToken);
    mockLocalStorage.setItem(PLAYER_ID_STORAGE_KEY, primaryPlayerId);
    mockLocalStorage.setItem(PLAYER_NAME_STORAGE_KEY, primaryPlayerName);

    // 2. Tab 2 opens in same browser: initial sessionStorage is empty, inherits primary from localStorage
    expect(readGuestToken()).toBe(primaryToken);
    expect(getOrCreatePlayerId()).toBe(primaryPlayerId);

    // 3. Tab 2 encounters duplicate-player when joining host's room:
    // Tab 2 marks itself as ephemeral!
    markEphemeralSession();
    expect(isEphemeralSession()).toBe(true);

    clearGuestToken({ ephemeralOnly: true });
    const avatarId = createAndPersistPlayerId({ ephemeralOnly: true });
    const avatarName = "Avatar 9999";
    persistPlayerName(avatarName, { ephemeralOnly: true });

    // 4. Tab 2 receives roomAck containing fresh guest token:
    const avatarToken = "tok-avatar-secondary-guid";
    // Even if caller calls persistGuestToken without passing options, ambient isEphemeralSession() protects localStorage!
    persistGuestToken(avatarToken);

    // And subsequent getOrCreatePlayerId without options:
    const recheckedPlayerId = getOrCreatePlayerId();
    expect(recheckedPlayerId).toBe(avatarId);

    // 5. HARD INTEGRATION ASSERTIONS:
    // localStorage primary credentials MUST be byte-for-byte identical to baseline!
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe(primaryToken);
    expect(mockLocalStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(primaryPlayerId);
    expect(mockLocalStorage.getItem(PLAYER_NAME_STORAGE_KEY)).toBe(primaryPlayerName);

    // Tab 2's sessionStorage contains its ephemeral avatar credentials:
    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe(avatarToken);
    expect(mockSessionStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(avatarId);

    // 6. Simulate Tab 3 (a new tab opened without ephemeral flag):
    // New tab has empty sessionStorage:
    const tab3SessionStorage = new MemoryStorage();
    Object.defineProperty(globalThis, "window", {
      value: {
        localStorage: mockLocalStorage,
        sessionStorage: tab3SessionStorage,
        location: { href: "http://localhost:3000", search: "" },
        history: { replaceState: () => {}, state: null }
      },
      writable: true,
      configurable: true
    });

    expect(isEphemeralSession()).toBe(false);
    expect(readGuestToken()).toBe(primaryToken);
    expect(getOrCreatePlayerId()).toBe(primaryPlayerId);
    expect(readPlayerName()).toBe(primaryPlayerName);
  });

  it("protects ephemeral tabs from reviving dead primary localStorage token during chat self-healing", () => {
    // Primary tab baseline credentials in localStorage
    const deadPrimaryToken = "dead-primary-token-guid";
    mockLocalStorage.setItem(GUEST_TOKEN_STORAGE_KEY, deadPrimaryToken);
    mockLocalStorage.setItem(PLAYER_ID_STORAGE_KEY, "primary-player-id");
    mockLocalStorage.setItem(PLAYER_NAME_STORAGE_KEY, "Primary Player");

    // Avatar tab marked as ephemeral
    markEphemeralSession();
    expect(isEphemeralSession()).toBe(true);

    const staleAvatarToken = "stale-avatar-token";
    mockSessionStorage.setItem(GUEST_TOKEN_STORAGE_KEY, staleAvatarToken);

    // When guest-session-invalid occurs in chat:
    // clearGuestToken with ephemeralOnly clears sessionStorage but preserves localStorage
    clearGuestToken({ ephemeralOnly: isEphemeralSession() });
    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBeNull();
    // readGuestToken would fall back to deadPrimaryToken if called directly:
    expect(readGuestToken()).toBe(deadPrimaryToken);

    // The explicit self-healing payload construction does NOT call readGuestToken / getActivePlayer:
    const freshPlayer = {
      playerId: createAndPersistPlayerId({ ephemeralOnly: isEphemeralSession() }),
      playerName: "Primary Player",
      resetGuestIdentity: true
    };
    expect((freshPlayer as { guestToken?: string }).guestToken).toBeUndefined();

    // When server returns fresh guestToken for avatar tab, persistGuestToken only writes to sessionStorage:
    const healedAvatarToken = "healed-avatar-token-fresh";
    persistGuestToken(healedAvatarToken, { ephemeralOnly: isEphemeralSession() });

    expect(mockSessionStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe(healedAvatarToken);
    // localStorage MUST remain untouched and byte-for-byte identical to baseline:
    expect(mockLocalStorage.getItem(GUEST_TOKEN_STORAGE_KEY)).toBe(deadPrimaryToken);
  });
});

describe("resolveRoomErrorMessage", () => {
  it("resolves name-reserved and guest-session-invalid to localized or fallback messages", () => {
    expect(resolveRoomErrorMessage("name-reserved")).toBe("Name is registered. Please log in.");
    expect(
      resolveRoomErrorMessage("name-reserved", {
        nameReservedError: "该名称属于已注册玩家，请登录使用。"
      })
    ).toBe("该名称属于已注册玩家，请登录使用。");

    expect(resolveRoomErrorMessage("guest-session-invalid")).toBe(
      "Guest session expired. Starting a new session..."
    );
    expect(
      resolveRoomErrorMessage("guest-session-invalid", {
        guestSessionError: "Session expirée."
      })
    ).toBe("Session expirée.");

    expect(resolveRoomErrorMessage("custom-error-text")).toBe("custom-error-text");
    expect(resolveRoomErrorMessage(null)).toBeNull();
    expect(resolveRoomErrorMessage(undefined)).toBeNull();
  });

  it("assembles messages across all 6 locales and resolves guest-session-invalid without fallback (P3-2)", () => {
    const locales = ["en", "zh", "fr", "es", "ru", "ar"] as const;

    for (const locale of locales) {
      const dict = dictionaries[locale].game;
      expect(dict.room.guestSessionError).toBeDefined();
      expect(dict.room.guestSessionError.length).toBeGreaterThan(0);
      expect(dict.room.nameReservedError).toBeDefined();
      expect(dict.room.nameReservedError.length).toBeGreaterThan(0);

      const assembledMessages = buildRoomMessages(dict.room);
      expect(assembledMessages.guestSessionError).toBe(dict.room.guestSessionError);
      expect(assembledMessages.nameReservedError).toBe(dict.room.nameReservedError);

      // Verify penetration through resolveRoomErrorMessage:
      const resolvedGuestError = resolveRoomErrorMessage(
        { code: "guest-session-invalid", message: "English fallback from server" },
        assembledMessages
      );
      expect(resolvedGuestError).toBe(dict.room.guestSessionError);
      expect(resolvedGuestError).not.toBe("English fallback from server");

      const resolvedNameError = resolveRoomErrorMessage(
        { code: "name-reserved", message: "English fallback from server" },
        assembledMessages
      );
      expect(resolvedNameError).toBe(dict.room.nameReservedError);
      expect(resolvedNameError).not.toBe("English fallback from server");
    }
  });
});
