"use client";

import type { ReactNode } from "react";
import { useFollowLatest } from "../hooks/useFollowLatest";
import { History, RotateCcw, Undo2 } from "lucide-react";
import type { Board, GameStatus, Move, Point, Stone } from "@/game/types";
import type { GameDictionary } from "@/i18n/dictionaries";
import { formatCoordinate, GomokuBoard } from "../GomokuBoard";

export type LocalGameViewProps = {
  board: Board;
  canPlay: boolean;
  canUndo: boolean;
  dictionary: GameDictionary;
  moves: Move[];
  nextPlayer: Stone;
  onPointSelect: (point: Point) => void;
  onReset: () => void;
  onUndo: () => void;
  status: GameStatus;
  winningKey: Set<string>;
};

type AiPanel = {
  note: string;
  settings: ReactNode;
  thinking: string | null;
};

export function LocalGameView({
  ai,
  board,
  canPlay,
  canUndo,
  dictionary,
  moves,
  nextPlayer,
  onPointSelect,
  onReset,
  onUndo,
  status,
  winningKey
}: LocalGameViewProps & { ai?: AiPanel }) {
  const turn = ai?.thinking ?? getStatusText(status, dictionary.status);
  const stone = status.state === "won" ? status.winner : nextPlayer;

  return (
    <section className="play-view" data-play-view={ai ? "ai" : "local"}>
      <section className="status-card" aria-label={dictionary.status.panelLabel}>
        <div className="status-heading">
          <h2>{dictionary.status.title}</h2>
          <span className="move-count">{dictionary.status.moves} <b>{moves.length}</b></span>
        </div>
        <div className="turn" role="status" aria-atomic="true">
          {status.state !== "draw" && <span className={`stone-preview ${stone}`} aria-hidden="true" />}
          <div>
            <strong className="status-copy" data-ai-thinking-indicator={ai?.thinking != null ? "" : undefined}>
              {turn}
            </strong>
            <p className="status-note">{ai?.note ?? dictionary.modes.local}</p>
          </div>
        </div>
      </section>

      <div className="play-area">
        <GomokuBoard
          board={board}
          isInteractive={canPlay}
          labels={{
            board: dictionary.board.label,
            point: dictionary.board.point,
            black: dictionary.status.blackStone,
            white: dictionary.status.whiteStone
          }}
          lastMove={moves.at(-1) ?? null}
          previewStone={nextPlayer}
          winningKey={winningKey}
          onPointSelect={onPointSelect}
        />
      </div>

      <div className="game-actions">
        <button className="mode-pill" disabled={!canUndo} onClick={onUndo} type="button">
          <Undo2 aria-hidden="true" focusable={false} />
          {dictionary.controls.undo}
        </button>
        <button className="mode-pill success" disabled={ai?.thinking != null} onClick={onReset} type="button">
          <RotateCcw aria-hidden="true" focusable={false} />
          {dictionary.controls.reset}
        </button>
      </div>
      {ai?.settings}
      <MoveHistory dictionary={dictionary} moves={moves} />
      <div className="ad-placeholder" role="note" aria-label={dictionary.ads.label}>
        {dictionary.ads.placeholder}
      </div>
    </section>
  );
}

function MoveHistory({ dictionary, moves }: { dictionary: GameDictionary; moves: Move[] }) {
  const list = useFollowLatest<HTMLOListElement>(moves.at(-1)?.moveNumber);

  return (
    <section className="play-history" aria-label={dictionary.room.moveHistory}>
      <h2><History aria-hidden="true" />{dictionary.room.moveHistory}</h2>
      {moves.length === 0 ? (
        <div className="history-empty">
          <span className="empty-board" aria-hidden="true">
            <span className="stone-preview black" />
            <span className="stone-preview white" />
          </span>
          <strong>{dictionary.room.noMoves}</strong>
          <p>{dictionary.board.firstMoveHint}</p>
        </div>
      ) : (
        <ol ref={list} aria-label={dictionary.room.moveHistory} tabIndex={0}>
          {moves.map((move) => (
            <li key={move.moveNumber} aria-current={move === moves.at(-1) ? "step" : undefined}>
              <span className="move-index">{move.moveNumber}</span>
              <span
                className={`stone-preview ${move.stone}`}
                role="img"
                aria-label={move.stone === "black" ? dictionary.status.blackStone : dictionary.status.whiteStone}
              />
              <bdi dir="ltr">{formatCoordinate(move)}</bdi>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function getStatusText(status: GameStatus, labels: GameDictionary["status"]) {
  if (status.state === "won") {
    return status.winner === "black" ? labels.blackWins : labels.whiteWins;
  }
  if (status.state === "draw") {
    return labels.draw;
  }
  return status.nextPlayer === "black" ? labels.blackTurn : labels.whiteTurn;
}
