"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, LogIn, LogOut, Pencil, Trophy, UserRound, Users } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { GameDictionary } from "@/i18n/dictionaries";
import { COPY_FEEDBACK_DURATION_MS, MAX_PLAYER_NAME_LENGTH } from "@/lib/constants";
import { handleTabNavigation, TabPanel } from "../tab-navigation";
import { isAccountIdentityReady } from "../account-identity";
import { copyTextWithFallback } from "../hooks/room-state-utils";
import { getProfileUrl } from "../profile/profile-url";
import type { FriendRoomController } from "../useFriendRoom";
import { useOptionalRoomContext } from "./RoomContext";
import { LobbyLeaderboard } from "./lobby/LobbyLeaderboard";
import { LobbyMatchmaking } from "./lobby/LobbyMatchmaking";
import { LobbyProfilePanel } from "./lobby/LobbyProfilePanel";
import { LobbyPublicChat } from "./lobby/LobbyPublicChat";
import { LobbyRoomList } from "./lobby/LobbyRoomList";
import { LobbyUsersPanel } from "./lobby/LobbyUsersPanel";

export type OnlineViewProps = {
  dictionary: GameDictionary;
  locale?: Locale;
  room?: FriendRoomController;
};

export type OnlineLobbyViewProps = {
  dictionary: GameDictionary;
  locale: Locale;
  onPlayAi: () => void;
  room?: FriendRoomController;
};

export type LobbySection = "community" | "friends" | "identity" | "progress";

export function OnlineJoiningView({ dictionary, room: roomProp }: OnlineViewProps) {
  const room = useOptionalRoomContext(roomProp);
  return (
    <section aria-label={dictionary.room.panelLabel} className="room-panel" data-online-view="joining">
      <p aria-live="polite" className="room-message">
        {dictionary.room.joiningRoom}
      </p>
      {room.error ? <p className="room-error">{room.error}</p> : null}
    </section>
  );
}

export function OnlineLobbyView({ dictionary, locale, onPlayAi, room: roomProp }: OnlineLobbyViewProps) {
  const room = useOptionalRoomContext(roomProp);
  const { refreshPresence } = room;
  const refreshPresenceRef = useRef(refreshPresence);
  const labels = dictionary.room;
  const [activeSection, setActiveSection] = useState<LobbySection | null>(null);
  const [authTab, setAuthTab] = useState<"guest" | "login" | "register">("guest");
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginToken, setLoginToken] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [copiedToken, setCopiedToken] = useState(false);

  useEffect(() => {
    refreshPresenceRef.current = refreshPresence;
  });

  useEffect(() => {
    if (isAccountIdentityReady(room.accountStatus)) {
      refreshPresenceRef.current();
    }
  }, [room.accountStatus]);

  function toggleSection(section: LobbySection) {
    setActiveSection((current) => (current === section ? null : section));
  }

  function handleSignOut() {
    // The lobby stays mounted across sign-out. Clear controlled fields as well
    // as the persisted session so the next player gets an empty sign-in form.
    setLoginIdentifier("");
    setLoginPassword("");
    setLoginToken("");
    setRegisterPassword("");
    setCopiedToken(false);
    setAuthTab("guest");
    room.signOutAccount();
  }

  const handleCopyToken = useCallback(() => {
    if (!room.account?.token) {
      return;
    }

    if (!navigator.clipboard) {
      if (copyTextWithFallback(room.account.token)) {
        setCopiedToken(true);
      }
      return;
    }

    void navigator.clipboard
      .writeText(room.account.token)
      .then(() => setCopiedToken(true))
      .catch(() => {
        if (room.account?.token && copyTextWithFallback(room.account.token)) {
          setCopiedToken(true);
        }
      });
  }, [room.account]);

  useEffect(() => {
    if (!copiedToken) {
      return;
    }

    const timeout = window.setTimeout(() => setCopiedToken(false), COPY_FEEDBACK_DURATION_MS);
    return () => window.clearTimeout(timeout);
  }, [copiedToken]);

  return (
    <section aria-label={labels.panelLabel} className="room-panel" data-online-view="lobby">
      <div className="lobby-entrance">
        <div className="lobby-heading">
          <span className="profile-icon" aria-hidden="true"><UserRound /></span>
          <div className="lobby-player">
            <p className="metric-label">{labels.panelLabel}</p>
            <strong><bdi>{room.account?.displayName ?? room.playerName}</bdi></strong>
            {room.account ? <p className="room-message"><bdi dir="ltr">@{room.account.publicHandle}</bdi></p> : null}
          </div>
          <button
            aria-expanded={activeSection === "identity"}
            className="mode-pill lobby-identity-button"
            data-lobby-section-toggle="identity"
            onClick={() => toggleSection("identity")}
            type="button"
          >
            <Pencil aria-hidden="true" focusable={false} />
            {labels.editIdentity}
          </button>
        </div>

        {activeSection === "identity" ? (
          <section className="lobby-disclosure-panel" data-lobby-section="identity">
            {room.account ? (
              <>
                <div className="room-fields lobby-identity-fields">
                  <label className="room-field">
                    <span>{labels.playerName}</span>
                    <input
                      disabled
                      maxLength={MAX_PLAYER_NAME_LENGTH}
                      type="text"
                      value={room.account.displayName}
                    />
                  </label>
                  <label className="room-field">
                    <span>{labels.publicHandle}</span>
                    <input
                      disabled
                      type="text"
                      value={`@${room.account.publicHandle}`}
                    />
                  </label>
                </div>
                <div className="room-account">
                  <div>
                    <p className="metric-label">{labels.account}</p>
                    <strong><bdi>{room.account.displayName}</bdi></strong>
                    <p className="room-message"><bdi dir="ltr">@{room.account.publicHandle}</bdi></p>
                  </div>
                  <div className="room-account-actions">
                    <a className="mode-pill" href={getProfileUrl(locale, room.account.playerId, room.account.displayName)}>
                      <UserRound aria-hidden="true" focusable={false} />
                      {labels.profile}
                    </a>
                    <button
                      className="mode-pill"
                      onClick={handleCopyToken}
                      title={labels.copyAccountToken}
                      type="button"
                    >
                      {copiedToken ? <Check aria-hidden="true" focusable={false} /> : <Copy aria-hidden="true" focusable={false} />}
                      {copiedToken ? labels.accountTokenCopied : labels.copyAccountToken}
                    </button>
                    <button className="mode-pill" onClick={handleSignOut} type="button">
                      <LogOut aria-hidden="true" focusable={false} />
                      {labels.signOutAccount}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div
                  aria-label={labels.account}
                  className="lobby-auth-tab-list"
                  onKeyDown={handleTabNavigation}
                  role="tablist"
                >
                  <button
                    aria-controls="auth-panel-guest"
                    aria-selected={authTab === "guest"}
                    className={`mode-pill ${authTab === "guest" ? "active" : ""}`}
                    id="auth-tab-guest"
                    onClick={() => setAuthTab("guest")}
                    role="tab"
                    tabIndex={authTab === "guest" ? 0 : -1}
                    type="button"
                  >
                    {labels.guestAccount}
                  </button>
                  <button
                    aria-controls="auth-panel-login"
                    aria-selected={authTab === "login"}
                    className={`mode-pill ${authTab === "login" ? "active" : ""}`}
                    id="auth-tab-login"
                    onClick={() => setAuthTab("login")}
                    role="tab"
                    tabIndex={authTab === "login" ? 0 : -1}
                    type="button"
                  >
                    {labels.loginTab}
                  </button>
                  <button
                    aria-controls="auth-panel-register"
                    aria-selected={authTab === "register"}
                    className={`mode-pill ${authTab === "register" ? "active" : ""}`}
                    id="auth-tab-register"
                    onClick={() => setAuthTab("register")}
                    role="tab"
                    tabIndex={authTab === "register" ? 0 : -1}
                    type="button"
                  >
                    {labels.registerTab}
                  </button>
                </div>

                <TabPanel active={authTab === "guest"} group="auth" name="guest" className="lobby-disclosure-panel">
                  <div className="room-fields lobby-identity-fields">
                    <label className="room-field lobby-identity-span-2">
                      <span>{labels.playerName}</span>
                      <input
                        dir="auto"
                        maxLength={MAX_PLAYER_NAME_LENGTH}
                        onBlur={refreshPresence}
                        onChange={(event) => room.setPlayerName(event.target.value)}
                        placeholder={labels.playerNamePlaceholder}
                        type="text"
                        value={room.playerName}
                      />
                    </label>
                  </div>
                  <div className="room-account">
                    <div>
                      <p className="metric-label">{labels.account}</p>
                      <strong>{labels.guestAccount}</strong>
                    </div>
                  </div>
                </TabPanel>

                <TabPanel active={authTab === "login"} group="auth" name="login">
                  <form
                    className="room-fields lobby-identity-fields"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (!loginIdentifier.trim() && !loginToken.trim()) {
                        return;
                      }
                      room.loginAccount({
                        identifier: loginIdentifier.trim() || undefined,
                        password: loginPassword || undefined,
                        ownershipToken: loginToken.trim() || undefined,
                        token: loginToken.trim() || undefined
                      });
                    }}
                  >
                    <label className="room-field">
                      <span>{labels.accountIdentifier}</span>
                      <input
                        autoCapitalize="none"
                        maxLength={32}
                        onChange={(event) => setLoginIdentifier(event.target.value)}
                        placeholder={labels.accountIdentifierPlaceholder}
                        spellCheck={false}
                        type="text"
                        autoComplete="username"
                        value={loginIdentifier}
                      />
                    </label>
                    <label className="room-field">
                      <span>{labels.accountPassword}</span>
                      <input
                        autoCapitalize="none"
                        maxLength={128}
                        onChange={(event) => setLoginPassword(event.target.value)}
                        placeholder={labels.accountPasswordPlaceholder}
                        type="password"
                        autoComplete="current-password"
                        value={loginPassword}
                      />
                    </label>
                    <label className="room-field lobby-identity-span-2">
                      <span>{labels.accountTokenInput}</span>
                      <input
                        autoCapitalize="none"
                        maxLength={128}
                        onChange={(event) => setLoginToken(event.target.value)}
                        placeholder={labels.accountTokenPlaceholder}
                        spellCheck={false}
                        type="password"
                        autoComplete="off"
                        value={loginToken}
                      />
                    </label>
                    <div className="room-account-actions lobby-identity-span-2">
                      <button
                        className="mode-pill success"
                        disabled={room.accountStatus === "loading" || (!loginIdentifier.trim() && !loginToken.trim())}
                        type="submit"
                      >
                        <LogIn aria-hidden="true" focusable={false} />
                        {room.accountStatus === "loading" ? labels.accountLoading : labels.loginAccount}
                      </button>
                    </div>
                  </form>
                </TabPanel>

                <TabPanel active={authTab === "register"} group="auth" name="register">
                  <form
                    className="room-fields lobby-identity-fields"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (!room.playerName.trim()) {
                        return;
                      }
                      room.registerAccount({
                        password: registerPassword || undefined
                      });
                    }}
                  >
                    <label className="room-field">
                      <span>{labels.playerName}</span>
                      <input
                        dir="auto"
                        maxLength={MAX_PLAYER_NAME_LENGTH}
                        onChange={(event) => room.setPlayerName(event.target.value)}
                        placeholder={labels.playerNamePlaceholder}
                        type="text"
                        value={room.playerName}
                      />
                    </label>
                    <label className="room-field">
                      <span>{labels.publicHandle}</span>
                      <input
                        autoCapitalize="none"
                        dir="auto"
                        maxLength={20}
                        onChange={(event) => room.setRegistrationHandle(event.target.value)}
                        placeholder={labels.publicHandlePlaceholder}
                        spellCheck={false}
                        type="text"
                        value={room.registrationHandle}
                      />
                    </label>
                    <label className="room-field lobby-identity-span-2">
                      <span>{labels.accountPassword}</span>
                      <input
                        autoCapitalize="none"
                        maxLength={128}
                        onChange={(event) => setRegisterPassword(event.target.value)}
                        placeholder={labels.accountPasswordPlaceholder}
                        type="password"
                        autoComplete="new-password"
                        value={registerPassword}
                      />
                    </label>
                    <div className="room-account-actions lobby-identity-span-2">
                      <button
                        className="mode-pill success"
                        disabled={room.accountStatus === "loading" || !room.playerName.trim()}
                        type="submit"
                      >
                        <UserRound aria-hidden="true" focusable={false} />
                        {room.accountStatus === "loading" ? labels.accountLoading : labels.registerAccount}
                      </button>
                    </div>
                  </form>
                </TabPanel>
              </>
            )}
          </section>
        ) : null}

        <LobbyMatchmaking
          dictionary={dictionary}
          isFriendsOpen={activeSection === "friends"}
          onToggleFriends={() => toggleSection("friends")}
          room={room}
        />

        {room.error ? <p className="room-error" role="alert">{room.error}</p> : null}
      </div>

      <LobbyRoomList dictionary={dictionary} onPlayAi={onPlayAi} room={room} />

      <div className="lobby-secondary-actions">
        <button
          aria-expanded={activeSection === "community"}
          className="mode-pill"
          data-lobby-section-toggle="community"
          onClick={() => toggleSection("community")}
          type="button"
        >
          <Users aria-hidden="true" focusable={false} />
          {labels.publicChat} / {labels.onlineUsers}
        </button>
        <button
          aria-expanded={activeSection === "progress"}
          className="mode-pill"
          data-lobby-section-toggle="progress"
          onClick={() => toggleSection("progress")}
          type="button"
        >
          <Trophy aria-hidden="true" focusable={false} />
          {labels.profile} / {labels.leaderboard}
        </button>
      </div>

      {activeSection === "community" ? (
        <section className="lobby-disclosure-panel" data-lobby-section="community">
          <LobbyPublicChat dictionary={dictionary} locale={locale} room={room} />
          <LobbyUsersPanel dictionary={dictionary} room={room} />
        </section>
      ) : null}

      {activeSection === "progress" ? (
        <section className="lobby-disclosure-panel" data-lobby-section="progress">
          <LobbyProfilePanel dictionary={dictionary} locale={locale} room={room} />
          <LobbyLeaderboard dictionary={dictionary} locale={locale} room={room} />
        </section>
      ) : null}

      <div className="ad-placeholder" role="note" aria-label={dictionary.ads.label}>
        {dictionary.ads.placeholder}
      </div>
    </section>
  );
}

// Re-export sub-components for flexible consumer imports
export { LobbyUsersPanel, OnlineUsersPanel } from "./lobby/LobbyUsersPanel";
export { LobbyProfilePanel, RoomProfilePanel } from "./lobby/LobbyProfilePanel";
export { LobbyLeaderboard, LeaderboardPanel } from "./lobby/LobbyLeaderboard";
export { LobbyPublicChat, PublicChatPanel } from "./lobby/LobbyPublicChat";
export { LobbyMatchmaking, RoomMatchmakingPanel } from "./lobby/LobbyMatchmaking";
export { LobbyRoomList, RoomLobbyList, LobbyPanel } from "./lobby/LobbyRoomList";
