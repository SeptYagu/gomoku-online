import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createBoard, placeStone } from "@/game/board";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatCoordinate } from "../GomokuBoard";
import { AiGameView } from "./AiGameView";
import { LocalGameView, type LocalGameViewProps } from "./LocalGameView";

function position(locale: Locale): LocalGameViewProps {
  const center = { col: 7, row: 7 };
  return {
    board: placeStone(createBoard(), center, "black"),
    canPlay: true,
    canUndo: true,
    dictionary: getDictionary(locale).game,
    moves: [{ ...center, moveNumber: 1, stone: "black" }],
    nextPlayer: "white",
    onPointSelect: () => {},
    onReset: () => {},
    onUndo: () => {},
    status: { state: "playing", nextPlayer: "white" },
    winningKey: new Set()
  };
}

describe("play view", () => {
  it("uses the visible board files and ranks even in the last column", () => {
    expect(formatCoordinate({ row: 0, col: 0 })).toBe("A1");
    expect(formatCoordinate({ row: 7, col: 6 })).toBe("G8");
    expect(formatCoordinate({ row: 14, col: 14 })).toBe("O15");
  });

  it.each(locales)("keeps one open keyboard entry and the same LTR coordinate in %s", (locale) => {
    const props = position(locale);
    const html = renderToStaticMarkup(createElement(LocalGameView, props));
    expect(html).toContain('dir="ltr" role="grid"');
    expect(html.match(/role="gridcell"/g)).toHaveLength(225);
    expect(html.match(/<button[^>]*role="gridcell"[^>]*tabindex="0"/gi)).toHaveLength(1);
    expect(html).toMatch(/data-board-point="7:8"[^>]*tabindex="0"/i);
    expect(html).toMatch(/data-board-point="7:7"[^>]*disabled/);
    expect(html).toMatch(/aria-current="step"[^>]*data-board-point="7:7"/);
    expect(html).toContain('<li aria-current="step">');
    expect(html).toContain('<bdi dir="ltr">H8</bdi>');
    expect(html).toContain(props.dictionary.status.whiteTurn);
    expect(html).not.toContain(props.dictionary.board.firstMoveHint);
  });

  it("exposes no playable point during the AI countdown and retains next-game settings", () => {
    const props = position("en");
    const html = renderToStaticMarkup(createElement(AiGameView, {
      ...props,
      aiDifficulty: "normal",
      aiThinkingCountdown: 7,
      canPlay: false,
      canUndo: false,
      firstPlayer: "human",
      isAiThinking: true,
      onCancelPendingSettings: () => {},
      onDifficultyChange: () => {},
      onFirstPlayerChange: () => {},
      pendingDifficulty: "expert",
      pendingFirstPlayer: "ai"
    }));
    expect(html.match(/<button[^>]*disabled[^>]*role="gridcell"/g)).toHaveLength(225);
    expect(html).toContain(props.dictionary.ai.thinkingCountdown.replace("{seconds}", "7"));
    expect(html).toContain("data-ai-pending-settings");
    expect(html).toContain(`${props.dictionary.ai.aiFirst} · ${props.dictionary.ai.expert}`);
  });
});
