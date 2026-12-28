"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageSquare, Users, Wifi } from "lucide-react";
import { createBoard, getGameResult, getOpponent, placeStone } from "@/game/board";
import type { Board, GameStatus, Move, Point, Stone } from "@/game/types";
import type { Locale } from "@/i18n/config";
import type { FeedbackDictionary, GameDictionary } from "@/i18n/dictionaries";
import type { RoomSnapshot } from "@/server/rooms";
import {
  canRestoreBootGame,
  restoreBootActiveGameSnapshot,
  useBootActiveGame,
  useBootGameMode,
  useIsHydrated
} from "./client-boot-state";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { InteractionConfirmation } from "./InteractionConfirmation";
import {
  getModeChangeDecision,
  requiresOnlineLeaveConfirmation
} from "./interaction-guards";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { GameTableView } from "./online/GameTableView";
import { OnlineJoiningView, OnlineLobbyView } from "./online/OnlineLobbyView";
import { RoomProvider } from "./online/RoomContext";
import { TableSidebar } from "./online/TableSidebar";
import { createTableReplay, type TableReplayState } from "./online/table-replay";
import { deriveGameWorkspace, isOnlineWorkspaceEnabled, type GameMode } from "./online/workspace-state";
import { AiGameView, type FirstPlayer } from "./play/AiGameView";
import { LocalGameView } from "./play/LocalGameView";
import { getAiStone, replayMoves, useAiGame } from "./hooks/useAiGame";
import { buildRoomMessages } from "./hooks/room-state-utils";
import { useFriendRoom } from "./useFriendRoom";
import type { AiDifficulty } from "@/game/ai";
import {
  clearActiveGame,
  saveActiveAiGame,
  saveActiveLocalGame,
  saveSelectedWorkspace
} from "@/lib/game-persistence";

type GameShellProps = {
  dictionary: GameDictionary;
  feedbackDictionary?: FeedbackDictionary;
  locale: Locale;
};

type PendingTransition = {
  kind: "ai" | "online";
  nextMode: GameMode | null;
};

const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "unknown";

export function GameShell({ dictionary, feedbackDictionary, locale }: GameShellProps) {
  // 判断是否已完成客户端水合，避免在首轮 SSR/水合阶段提前执行恢复守卫
  const isHydrated = useIsHydrated();
  // 模式与活跃对局通过实例级快照在组件挂载时求值，避免 SSR/CSR 水合不一致
  const bootActiveGame = useBootActiveGame();
  const bootMode = useBootGameMode();
  const [modeOverride, setMode] = useState<GameMode | null>(null);
  const mode = modeOverride ?? bootMode;

  const initialSnapshot = useMemo(() => {
    if (canRestoreBootGame(bootActiveGame, bootMode)) {
      return restoreBootActiveGameSnapshot(bootActiveGame);
    }
    return {
      board: createBoard(),
      moves: [] as Move[],
      status: { state: "playing" as const, nextPlayer: "black" as const },
      nextPlayer: "black" as const
    };
  }, [bootActiveGame, bootMode]);

  const [board, setBoard] = useState<Board>(() => initialSnapshot.board);
  const [nextPlayer, setNextPlayer] = useState<Stone>(() => initialSnapshot.nextPlayer);
  const [status, setStatus] = useState<GameStatus>(() => initialSnapshot.status);
  const [moves, setMoves] = useState<Move[]>(() => initialSnapshot.moves);

  const transitionTrigger = useRef<HTMLElement | null>(null);
  const [pendingTransition, setPendingTransition] = useState<PendingTransition | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [tableReplay, setTableReplay] = useState<TableReplayState | null>(null);

  const resetGameRef = useRef<((options?: { nextMode?: GameMode; nextDifficulty?: AiDifficulty; nextFirstPlayer?: FirstPlayer }) => void) | null>(null);
  const commitGameStateRef = useRef<((nextBoard: Board, nextMoves: Move[], nextStatus: GameStatus) => void) | null>(null);
  const hasHealedRef = useRef(false);
  const hasRestoredBootRef = useRef(false);
  const bootMovesBaselineRef = useRef<number | null>(null);

  const handleResetFromAi = useCallback((options?: { nextDifficulty?: AiDifficulty; nextFirstPlayer?: FirstPlayer }) => {
    resetGameRef.current?.(options);
  }, []);

  const aiGame = useAiGame({
    mode,
    moves,
    initialAiDifficulty: bootActiveGame?.mode === "ai" ? bootActiveGame.aiDifficulty : undefined,
    initialFirstPlayer: bootActiveGame?.mode === "ai" ? bootActiveGame.firstPlayer : undefined,
    initialOpeningSeed: bootActiveGame?.mode === "ai" ? bootActiveGame.openingSeed : undefined,
    onCommitGameState: (...args) => commitGameStateRef.current?.(...args),
    onResetGame: handleResetFromAi
  });
  const aiGameRef = useRef(aiGame);
  useIsomorphicLayoutEffect(() => {
    aiGameRef.current = aiGame;
  });

  const commitGameState = useCallback((nextBoard: Board, nextMoves: Move[], nextStatus: GameStatus) => {
    setBoard(nextBoard);
    setMoves(nextMoves);
    setStatus(nextStatus);
    setNextPlayer(nextStatus.state === "playing" ? nextStatus.nextPlayer : (nextMoves.at(-1)?.stone ?? "black"));
    hasRestoredBootRef.current = true;

    if (mode === "local") {
      saveActiveLocalGame(nextMoves);
    } else if (mode === "ai") {
      saveActiveAiGame(nextMoves, aiGame.aiDifficulty, aiGame.firstPlayer, aiGame.getOpeningSeed());
    }
  }, [mode, aiGame]);

  useEffect(() => {
    commitGameStateRef.current = commitGameState;
  });

  // URL 启动参数命中 ?room= 时同步写入工作区记录
  useEffect(() => {
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("room")) {
      saveSelectedWorkspace("room");
    }
  }, []);

  // 水合完成/软导航挂载后一次性采纳 bootActiveGame 恢复快照并同步状态（修复 P1-1 与 P2-1）
  useIsomorphicLayoutEffect(() => {
    // 必须等待真实客户端生命周期就绪，严禁在首轮 server snapshot 水合阶段提前消费守卫（修复 P1-1）
    if (!isHydrated) {
      return;
    }

    if (hasRestoredBootRef.current) {
      return;
    }

    if (canRestoreBootGame(bootActiveGame, bootMode)) {
      hasRestoredBootRef.current = true;
      bootMovesBaselineRef.current = bootActiveGame.moves.length;

      const restored = restoreBootActiveGameSnapshot(bootActiveGame);
      setBoard(restored.board);
      setMoves(restored.moves);
      setStatus(restored.status);
      setNextPlayer(restored.nextPlayer);

      if (bootActiveGame.mode === "ai") {
        aiGameRef.current.restoreSettings(
          bootActiveGame.aiDifficulty,
          bootActiveGame.firstPlayer,
          bootActiveGame.openingSeed
        );

        const targetAiStone = getAiStone(bootActiveGame.firstPlayer);
        if (restored.status.state === "playing" && restored.nextPlayer === targetAiStone) {
          hasHealedRef.current = true;
          void aiGameRef.current.commitAiTurn(
            restored.board,
            restored.moves,
            bootActiveGame.aiDifficulty,
            bootActiveGame.firstPlayer
          );
        } else {
          hasHealedRef.current = true;
        }
      } else {
        hasHealedRef.current = true;
      }

      return () => {
        aiGameRef.current.cancelAiTurn();
        hasRestoredBootRef.current = false;
        hasHealedRef.current = false;
      };
    }

    // 若模式不匹配（如从存量单机/人机对局经 ?room= 链接进入联机房间），或无活跃对局可恢复
    // 必须在真实客户端快照就绪后标记已完成恢复与自愈，杜绝幽灵搜索并保持模式切换按钮解锁
    if (typeof window !== "undefined") {
      hasRestoredBootRef.current = true;
      hasHealedRef.current = true;
    }

    return () => {
      aiGameRef.current.cancelAiTurn();
      hasRestoredBootRef.current = false;
      hasHealedRef.current = false;
    };
  }, [isHydrated, bootActiveGame, bootMode]);

  // AI 恢复自愈握手（仅作为兜底；主路径由挂载/水合恢复 layout effect 同步执行）
  useEffect(() => {
    if (hasHealedRef.current) {
      return;
    }
    if (
      mode === "ai" &&
      status.state === "playing" &&
      moves.length > 0 &&
      bootMovesBaselineRef.current !== null &&
      moves.length === bootMovesBaselineRef.current
    ) {
      const targetAiStone = getAiStone(aiGame.firstPlayer);
      if (nextPlayer === targetAiStone) {
        hasHealedRef.current = true;
        void aiGame.commitAiTurn(board, moves, aiGame.aiDifficulty, aiGame.firstPlayer);
      }
    }
  }, [mode, status.state, moves, nextPlayer, aiGame, board]);

  const friendRoom = useFriendRoom({
    enabled: isOnlineWorkspaceEnabled(mode),
    messages: buildRoomMessages(dictionary.room)
  });

  const resetGame = useCallback(({
    nextMode = mode,
    nextDifficulty = aiGame.aiDifficulty,
    nextFirstPlayer = aiGame.firstPlayer
  }: {
    nextMode?: GameMode;
    nextDifficulty?: AiDifficulty;
    nextFirstPlayer?: FirstPlayer;
  } = {}) => {
    hasHealedRef.current = true;
    hasRestoredBootRef.current = true;
    clearActiveGame();
    aiGame.cancelAiTurn();
    const snapshot = aiGame.createInitialSnapshot(nextMode, nextDifficulty, nextFirstPlayer);

    setBoard(snapshot.board);
    setNextPlayer(snapshot.nextPlayer);
    setStatus(snapshot.status);
    setMoves(snapshot.moves);

    if (nextMode === "ai" && snapshot.moves.length > 0) {
      saveActiveAiGame(snapshot.moves, nextDifficulty, nextFirstPlayer, aiGame.getOpeningSeed());
    }
  }, [aiGame, mode]);

  useEffect(() => {
    resetGameRef.current = resetGame;
  });

  function completeModeChange(nextMode: GameMode) {
    hasHealedRef.current = true;
    hasRestoredBootRef.current = true;
    clearActiveGame();
    saveSelectedWorkspace(nextMode);

    if (nextMode === "room") {
      aiGame.cancelAiTurn();
      setMode(nextMode);
      return;
    }

    setTableReplay(null);

    let nextAiSettings = { aiDifficulty: aiGame.aiDifficulty, firstPlayer: aiGame.firstPlayer };
    if (nextMode === "ai") {
      nextAiSettings = aiGame.applyPendingSettingsOnModeEnter();
    }

    setMode(nextMode);
    resetGame({
      nextDifficulty: nextAiSettings.aiDifficulty,
      nextFirstPlayer: nextAiSettings.firstPlayer,
      nextMode
    });
  }

  function leaveOnlineRoomThen(nextMode: GameMode | null) {
    setIsTransitioning(true);
    friendRoom.leaveRoom((left) => {
      setIsTransitioning(false);

      if (!left) {
        return;
      }

      saveSelectedWorkspace("room");
      setPendingTransition(null);
      setTableReplay(null);
      if (nextMode) {
        completeModeChange(nextMode);
      }
    });
  }

  function handleModeChange(nextMode: GameMode) {
    if (pendingTransition) {
      // 已经有待确认的切换：忽略新的点击，避免确认态被悄悄改写。
      return;
    }

    const decision = getModeChangeDecision({
      currentMode: mode,
      localMoveCount: moves.length,
      nextMode,
      onlineRole: friendRoom.room?.role ?? null,
      onlineStatus: friendRoom.room?.snapshot.status ?? null
    });

    if (decision === "noop") {
      return;
    }

    if (decision === "confirm-ai" || decision === "confirm-online") {
      transitionTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPendingTransition({ kind: decision === "confirm-ai" ? "ai" : "online", nextMode });
      return;
    }

    if (mode === "room" && friendRoom.room) {
      leaveOnlineRoomThen(nextMode);
      return;
    }

    completeModeChange(nextMode);
  }

  function handleOnlineLeaveRequest() {
    if (
      requiresOnlineLeaveConfirmation(friendRoom.room?.role ?? null, friendRoom.room?.snapshot.status ?? null)
    ) {
      transitionTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPendingTransition({ kind: "online", nextMode: null });
      return;
    }

    friendRoom.leaveRoom((left) => {
      if (left) {
        saveSelectedWorkspace("room");
        setTableReplay(null);
      }
    });
  }

  function confirmPendingTransition() {
    if (!pendingTransition) {
      return;
    }

    if (pendingTransition.kind === "online") {
      leaveOnlineRoomThen(pendingTransition.nextMode);
      return;
    }

    const nextMode = pendingTransition.nextMode;
    setPendingTransition(null);
    if (nextMode) {
      completeModeChange(nextMode);
    }
  }

  const handleCancelPendingTransition = useCallback(() => {
    const trigger = transitionTrigger.current;
    setPendingTransition(null);
    window.requestAnimationFrame(() => {
      if (document.activeElement === document.body) {
        trigger?.focus({ preventScroll: true });
      }
    });
  }, []);

  function handleUndo() {
    aiGame.cancelAiTurn();
    const aiStone = aiGame.aiStone;

    if (moves.length === 0 || (mode === "ai" && aiGame.firstPlayer === "ai" && moves.length <= 1)) {
      return;
    }

    hasHealedRef.current = true;
    hasRestoredBootRef.current = true;

    const removeCount = mode === "ai" && moves.length >= 2 && moves.at(-1)?.stone === aiStone ? 2 : 1;
    const remainingMoves = moves.slice(0, Math.max(0, moves.length - removeCount));
    const nextBoard = replayMoves(remainingMoves);
    const nextStone = remainingMoves.length === 0 ? "black" : getOpponent(remainingMoves.at(-1)!.stone);

    setBoard(nextBoard);
    setMoves(remainingMoves);
    setNextPlayer(nextStone);
    setStatus({ state: "playing", nextPlayer: nextStone });

    if (mode === "local") {
      saveActiveLocalGame(remainingMoves);
    } else if (mode === "ai") {
      saveActiveAiGame(remainingMoves, aiGame.aiDifficulty, aiGame.firstPlayer, aiGame.getOpeningSeed());
    }
  }

  function handlePointSelect(point: Point) {
    if (mode === "room") {
      friendRoom.playMove(point);
      return;
    }

    const humanStone = aiGame.humanStone;

    if (status.state !== "playing") {
      return;
    }

    if (mode === "ai" && nextPlayer !== humanStone) {
      return;
    }

    try {
      const humanMove = {
        ...point,
        stone: nextPlayer,
        moveNumber: moves.length + 1
      };
      const nextBoard = placeStone(board, point, nextPlayer);
      const nextMoves = [...moves, humanMove];
      const result = getGameResult(nextBoard, point, nextPlayer);

      if (result.state !== "playing") {
        commitGameState(nextBoard, nextMoves, result);
        return;
      }

      if (mode === "ai") {
        commitGameState(nextBoard, nextMoves, result);
        void aiGame.commitAiTurn(nextBoard, nextMoves);
        return;
      }

      commitGameState(nextBoard, nextMoves, result);
    } catch {
      // Illegal clicks are intentionally ignored; the board remains authoritative.
    }
  }

  const roomSnapshot = friendRoom.room?.snapshot ?? null;
  const workspace = deriveGameWorkspace({
    hasRoom: roomSnapshot !== null,
    isJoiningRoom: friendRoom.isJoiningRoom,
    mode
  });
  const activeBoard = mode === "room" && roomSnapshot ? roomSnapshot.board : board;
  const activeMoves = mode === "room" ? (roomSnapshot?.moves ?? []) : moves;
  const activeStatus = mode === "room" ? getRoomGameStatus(roomSnapshot) : status;
  const activeNextPlayer =
    activeStatus.state === "playing" ? activeStatus.nextPlayer : (activeMoves.at(-1)?.stone ?? "black");
  const winningKey = useMemo(() => {
    if (activeStatus.state !== "won") {
      return new Set<string>();
    }

    return new Set(activeStatus.line.map((point) => `${point.row}:${point.col}`));
  }, [activeStatus]);
  const lastMove = activeMoves.at(-1) ?? null;
  const canUndo =
    mode !== "room" && !aiGame.isAiThinking && (mode === "ai" && aiGame.firstPlayer === "ai" ? moves.length > 1 : moves.length > 0);
  const canPlayPoint =
    mode === "room"
      ? friendRoom.canPlay
      : !aiGame.isAiThinking && status.state === "playing" && !(mode === "ai" && nextPlayer !== aiGame.humanStone);
  // 确认弹窗打开期间必须锁住模式切换：否则第二次点击会直接覆盖 pendingTransition，
  // 让用户以为自己在回答第一个问题时其实已经换了目标模式。
  const isModeSwitchLocked =
    aiGame.isAiThinking || friendRoom.isJoiningRoom || isTransitioning || pendingTransition !== null;

  return (
    <>
      <header className="site-header">
        <div className="top-bar">
          <h1 className="brand">
            <span className="brand-mark" aria-hidden="true" />
            {dictionary.appName}
          </h1>
          <div className="mode-strip" role="group" aria-label={dictionary.modes.label}>
            {(["local", "ai", "room"] as const).map((option) => {
              const Icon = { local: Users, ai: Bot, room: Wifi }[option];
              return (
                <button
                  aria-pressed={mode === option}
                  className={`mode-pill${mode === option ? " active" : ""}`}
                  data-game-mode={option}
                  disabled={isModeSwitchLocked}
                  key={option}
                  onClick={() => handleModeChange(option)}
                  type="button"
                >
                  <Icon aria-hidden="true" focusable={false} />
                  <span>{dictionary.modes[option]}</span>
                </button>
              );
            })}
          </div>
          <div className="top-actions">
            {feedbackDictionary ? (
              <Link
                href={`/${locale}/feedback`}
                className="icon-button feedback-nav-link"
                title={feedbackDictionary.title}
                aria-label={feedbackDictionary.navLabel}
              >
                <MessageSquare aria-hidden="true" size={18} />
                <span className="feedback-nav-label">{feedbackDictionary.navLabel}</span>
              </Link>
            ) : null}
            <LocaleSwitcher currentLocale={locale} label={dictionary.controls.language} />
            <ThemeToggle
              labels={{
                theme: dictionary.controls.theme,
                lightTheme: dictionary.controls.lightTheme,
                darkTheme: dictionary.controls.darkTheme
              }}
            />
          </div>
        </div>
      </header>
      <main
        aria-label={dictionary.heroTitle}
        className={`app-shell${workspace === "online-table" ? " table-shell" : ""}`}
      >
        {pendingTransition ? (
          <InteractionConfirmation
            cancelLabel={dictionary.controls.cancel}
            confirmLabel={
              isTransitioning
                ? dictionary.room.loading
                : pendingTransition.kind === "online"
                  ? dictionary.room.leaveRoom
                  : dictionary.controls.switchMode
            }
            description={
              pendingTransition.kind === "online"
                ? dictionary.controls.onlineExitDescription
                : dictionary.controls.aiExitDescription
            }
            error={pendingTransition.kind === "online" ? friendRoom.error : null}
            isSubmitting={isTransitioning}
            onCancel={handleCancelPendingTransition}
            onConfirm={confirmPendingTransition}
            title={
              pendingTransition.kind === "online"
                ? dictionary.controls.onlineExitTitle
                : dictionary.controls.aiExitTitle
            }
          />
        ) : null}

        {workspace === "local" ? (
          <LocalGameView
            board={board}
            canPlay={canPlayPoint}
            canUndo={canUndo}
            dictionary={dictionary}
            moves={moves}
            status={status}
            nextPlayer={activeNextPlayer}
            onPointSelect={handlePointSelect}
            onReset={() => resetGame()}
            onUndo={handleUndo}
            winningKey={winningKey}
          />
        ) : null}

        {workspace === "ai" ? (
          <AiGameView
            aiDifficulty={aiGame.aiDifficulty}
            aiThinkingCountdown={aiGame.aiThinkingCountdown}
            board={board}
            canPlay={canPlayPoint}
            canUndo={canUndo}
            dictionary={dictionary}
            firstPlayer={aiGame.firstPlayer}
            isAiThinking={aiGame.isAiThinking}
            moves={moves}
            status={status}
            nextPlayer={activeNextPlayer}
            onCancelPendingSettings={aiGame.cancelPendingSettings}
            onDifficultyChange={aiGame.handleDifficultyChange}
            onFirstPlayerChange={aiGame.handleFirstPlayerChange}
            onPointSelect={handlePointSelect}
            onReset={aiGame.handleAiReset}
            onUndo={handleUndo}
            pendingDifficulty={aiGame.pendingDifficulty}
            pendingFirstPlayer={aiGame.pendingFirstPlayer}
            winningKey={winningKey}
          />
        ) : null}

        <RoomProvider value={friendRoom}>
          {workspace === "online-lobby" ? (
            <OnlineLobbyView
              dictionary={dictionary}
              locale={locale}
              onPlayAi={() => handleModeChange("ai")}
            />
          ) : null}

          {workspace === "online-joining" ? (
            <OnlineJoiningView dictionary={dictionary} locale={locale} />
          ) : null}

          {workspace === "online-table" ? (
            <GameTableView
              board={activeBoard}
              dictionary={dictionary}
              isInteractive={canPlayPoint}
              lastMove={lastMove}
              onLeaveRequest={handleOnlineLeaveRequest}
              onPointSelect={handlePointSelect}
              onReplayChange={setTableReplay}
              previewStone={activeNextPlayer}
              replay={tableReplay}
              winningKey={winningKey}
            />
          ) : null}
          {workspace === "online-table" ? (
            <aside className="side-panel table-side-panel" aria-label={dictionary.room.panelLabel}>
              <TableSidebar
                dictionary={dictionary}
                locale={locale}
                onReplayGame={(gameId, replayMovesList) => setTableReplay(createTableReplay(gameId, replayMovesList))}
              />
            </aside>
          ) : null}
        </RoomProvider>
      </main>
      <footer className="app-version">
        <bdi dir="ltr">{`version: ${APP_VERSION}`}</bdi>
        {feedbackDictionary ? (
          <>
            {" · "}
            <Link href={`/${locale}/feedback`} className="feedback-footer-link">
              {feedbackDictionary.title}
            </Link>
          </>
        ) : null}
      </footer>
    </>
  );
}

function getRoomGameStatus(snapshot: RoomSnapshot | null): GameStatus {
  if (!snapshot) {
    return { state: "playing", nextPlayer: "black" };
  }

  if (snapshot.status === "finished") {
    return snapshot.winner ? { state: "won", winner: snapshot.winner, line: snapshot.winLine } : { state: "draw" };
  }

  if (snapshot.status === "abandoned") {
    return { state: "draw" };
  }

  return { state: "playing", nextPlayer: snapshot.currentTurn };
}
