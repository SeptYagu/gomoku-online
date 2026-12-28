"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { Board, Move, Point, Stone } from "@/game/types";
import { BoardLines } from "./BoardLines";

type GomokuBoardProps = {
  board: Board;
  labels: {
    board: string;
    point: string;
    black: string;
    white: string;
  };
  isInteractive: boolean;
  lastMove: Move | null;
  previewStone: Stone;
  winningKey: Set<string>;
  onPointSelect: (point: Point) => void;
};

const FILE_LABELS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O"];

export function formatCoordinate(point: Point) {
  return `${FILE_LABELS[point.col]}${point.row + 1}`;
}

export function GomokuBoard({
  board,
  labels,
  isInteractive,
  lastMove,
  previewStone,
  winningKey,
  onPointSelect
}: GomokuBoardProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const resumeKeyboard = useRef(false);
  const [activePoint, setActivePoint] = useState<Point>(() => ({
    row: Math.floor(board.length / 2),
    col: Math.floor((board[0]?.length ?? 1) / 2)
  }));
  const focusablePoint = useMemo(
    () => getFocusablePoint(board, activePoint, isInteractive),
    [activePoint, board, isInteractive]
  );

  useEffect(() => {
    // Occupied points are disabled. Keep a keyboard user in the grid after a move,
    // but never take focus back from chat, settings, or another deliberate action.
    if (resumeKeyboard.current && focusablePoint) {
      resumeKeyboard.current = false;
      if (document.activeElement === document.body || gridRef.current?.contains(document.activeElement)) {
        gridRef.current?.querySelector<HTMLButtonElement>(getPointSelector(focusablePoint))?.focus();
      }
    }
  }, [focusablePoint]);

  function handlePointKeyDown(event: KeyboardEvent<HTMLButtonElement>, point: Point) {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }

    // At the edge, keep the focus ring and viewport still. The next point is already
    // in the DOM even when its tabIndex is -1. onFocus updates the roving tab stop.
    event.preventDefault();
    const nextPoint = getKeyboardTarget(board, point, event.key);
    if (nextPoint) {
      gridRef.current?.querySelector<HTMLButtonElement>(getPointSelector(nextPoint))?.focus();
    }
  }

  return (
    <div className="board-wrap">
      <div className="board-frame" dir="ltr">
        <div className="board-coords board-files board-files-top" aria-hidden="true">
          {FILE_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="board-coords board-files board-files-bottom" aria-hidden="true">
          {FILE_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="board-coords board-ranks board-ranks-left" aria-hidden="true">
          {board.map((_, rowIndex) => (
            <span key={rowIndex}>{rowIndex + 1}</span>
          ))}
        </div>
        <div className="board-coords board-ranks board-ranks-right" aria-hidden="true">
          {board.map((_, rowIndex) => (
            <span key={rowIndex}>{rowIndex + 1}</span>
          ))}
        </div>
        <div
          className={`gomoku-board preview-${previewStone}`}
          dir="ltr"
          ref={gridRef}
          role="grid"
          aria-label={labels.board}
        >
          <BoardLines />
          {board.map((row, rowIndex) => (
            <div aria-rowindex={rowIndex + 1} className="board-row" key={rowIndex} role="row">
              {row.map((cell, colIndex) => {
                const key = `${rowIndex}:${colIndex}`;
                const point = { row: rowIndex, col: colIndex };
                const isLastMove = lastMove?.row === rowIndex && lastMove.col === colIndex;
                const isWinningStone = winningKey.has(key);
                const isFocusable =
                  focusablePoint?.row === rowIndex &&
                  focusablePoint.col === colIndex &&
                  cell === null;

                return (
                  <button
                    aria-colindex={colIndex + 1}
                    aria-current={isLastMove ? "step" : undefined}
                    aria-label={[
                      formatPointLabel(labels.point, rowIndex + 1, colIndex + 1),
                      formatCoordinate(point),
                      cell ? labels[cell] : null
                    ].filter(Boolean).join(" · ")}
                    className="board-point"
                    data-board-point={key}
                    disabled={!isInteractive || cell !== null}
                    key={key}
                    onClick={(event) => {
                      resumeKeyboard.current = event.detail === 0 && event.currentTarget === document.activeElement;
                      onPointSelect(point);
                    }}
                    onFocus={() => setActivePoint(point)}
                    onKeyDown={(event) => handlePointKeyDown(event, point)}
                    role="gridcell"
                    tabIndex={isFocusable ? 0 : -1}
                    type="button"
                  >
                    {cell ? (
                      <span
                        className={`stone ${cell} ${isLastMove ? "last" : ""} ${
                          isWinningStone ? "winning" : ""
                        }`}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatPointLabel(template: string, row: number, col: number): string {
  return template.replace("{row}", String(row)).replace("{col}", String(col));
}

function getFocusablePoint(
  board: Board,
  preferredPoint: Point,
  isInteractive: boolean
): Point | null {
  if (!isInteractive) {
    return null;
  }

  if (board[preferredPoint.row]?.[preferredPoint.col] === null) {
    return preferredPoint;
  }

  const adjacent = getNextOpenPoint(board, preferredPoint, 0, 1)
    ?? getNextOpenPoint(board, preferredPoint, 0, -1);
  if (adjacent) {
    return adjacent;
  }

  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < board[row].length; col += 1) {
      if (board[row][col] === null) {
        return { row, col };
      }
    }
  }

  return null;
}

function getKeyboardTarget(board: Board, point: Point, key: string): Point | null {
  switch (key) {
    case "ArrowUp":
      return getNextOpenPoint(board, point, -1, 0);
    case "ArrowDown":
      return getNextOpenPoint(board, point, 1, 0);
    case "ArrowLeft":
      return getNextOpenPoint(board, point, 0, -1);
    case "ArrowRight":
      return getNextOpenPoint(board, point, 0, 1);
    case "Home":
      return getOpenPointInRow(board, point.row, 0, 1);
    case "End":
      return getOpenPointInRow(board, point.row, board[point.row].length - 1, -1);
    default:
      return null;
  }
}

function getNextOpenPoint(
  board: Board,
  origin: Point,
  rowStep: number,
  colStep: number
): Point | null {
  let row = origin.row + rowStep;
  let col = origin.col + colStep;

  while (row >= 0 && col >= 0 && row < board.length && col < board[row].length) {
    if (board[row][col] === null) {
      return { row, col };
    }

    row += rowStep;
    col += colStep;
  }

  return null;
}

function getOpenPointInRow(
  board: Board,
  row: number,
  startCol: number,
  colStep: number
): Point | null {
  for (let col = startCol; col >= 0 && col < board[row].length; col += colStep) {
    if (board[row][col] === null) {
      return { row, col };
    }
  }

  return null;
}

function getPointSelector(point: Point): string {
  return `[data-board-point="${point.row}:${point.col}"]`;
}
