"use client";

import { Bot, UserRound, X } from "lucide-react";
import type { AiDifficulty } from "@/game/ai";
import { LocalGameView, type LocalGameViewProps } from "./LocalGameView";

export type FirstPlayer = "human" | "ai";

const AI_DIFFICULTIES: AiDifficulty[] = ["normal", "hard", "expert", "insane"];

type AiGameViewProps = LocalGameViewProps & {
  aiDifficulty: AiDifficulty;
  aiThinkingCountdown: number | null;
  firstPlayer: FirstPlayer;
  isAiThinking: boolean;
  onDifficultyChange: (difficulty: AiDifficulty) => void;
  onCancelPendingSettings: () => void;
  onFirstPlayerChange: (firstPlayer: FirstPlayer) => void;
  pendingDifficulty: AiDifficulty | null;
  pendingFirstPlayer: FirstPlayer | null;
};

export function AiGameView({
  aiDifficulty,
  aiThinkingCountdown,
  firstPlayer,
  isAiThinking,
  onDifficultyChange,
  onCancelPendingSettings,
  onFirstPlayerChange,
  pendingDifficulty,
  pendingFirstPlayer,
  ...play
}: AiGameViewProps) {
  const labels = play.dictionary.ai;
  const thinking = aiThinkingCountdown === null
    ? labels.thinking
    : labels.thinkingCountdown.replace("{seconds}", String(aiThinkingCountdown));
  const pending = [
    pendingFirstPlayer ? labels[pendingFirstPlayer === "ai" ? "aiFirst" : "humanFirst"] : null,
    pendingDifficulty ? labels[pendingDifficulty] : null
  ].filter(Boolean).join(" · ");

  const settings = (
    <div className="ai-settings">
      <div className="setting-group">
        <h2>{labels.firstPlayerLabel}</h2>
        <div className="difficulty-strip" role="group" aria-label={labels.firstPlayerLabel}>
          {(["human", "ai"] as const).map((player) => {
            const Icon = player === "human" ? UserRound : Bot;
            return (
              <button
                aria-pressed={firstPlayer === player}
                className={`mode-pill${firstPlayer === player ? " active" : ""}${pendingFirstPlayer === player ? " pending-setting" : ""}`}
                key={player}
                type="button"
                onClick={() => onFirstPlayerChange(player)}
                disabled={isAiThinking}
              >
                <Icon aria-hidden="true" focusable={false} />
                {player === "human" ? labels.humanFirst : labels.aiFirst}
              </button>
            );
          })}
        </div>
      </div>
      <div className="setting-group">
        <h2>{labels.difficultyLabel}</h2>
        <div className="difficulty-strip" role="group" aria-label={labels.difficultyLabel}>
          {AI_DIFFICULTIES.map((difficulty) => (
            <button
              aria-pressed={aiDifficulty === difficulty}
              className={`mode-pill${aiDifficulty === difficulty ? " active" : ""}${pendingDifficulty === difficulty ? " pending-setting" : ""}`}
              key={difficulty}
              type="button"
              onClick={() => onDifficultyChange(difficulty)}
              disabled={isAiThinking}
            >
              {labels[difficulty]}
            </button>
          ))}
        </div>
      </div>
      {pending ? (
        <div className="ai-pending-settings" data-ai-pending-settings role="status">
          <span>{labels.settingsNextGame.replace("{settings}", pending)}</span>
          <button className="mode-pill" onClick={onCancelPendingSettings} type="button">
            <X aria-hidden="true" focusable={false} />
            {labels.cancelSettingsChange}
          </button>
        </div>
      ) : null}
    </div>
  );

  return (
    <LocalGameView
      {...play}
      ai={{
        note: firstPlayer === "human" ? labels.playerBlackAiWhite : labels.playerWhiteAiBlack,
        settings,
        thinking: isAiThinking ? thinking : null
      }}
    />
  );
}
