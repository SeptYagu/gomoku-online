"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, RefreshCw, UserRound } from "lucide-react";
import {
  createSgfDataUrl,
  getProfileRecordSgfFileName,
  serializeProfileRecordToSgf
} from "@/game/game-record-sgf";
import { replayBoardAtMove } from "@/game/record-replay";
import type { Board, Move } from "@/game/types";
import type { Locale } from "@/i18n/config";
import type { GameDictionary } from "@/i18n/dictionaries";
import { PAGINATION } from "@/lib/constants";
import type {
  GameRecordFinishReason,
  GameRecordStatus,
  PlayerGameRecordResult,
  PlayerGameRecordSummary,
  PlayerProfileSnapshot
} from "@/server/game-records";

import { BoardLines } from "../BoardLines";
import { LocaleSwitcher } from "../LocaleSwitcher";
import { ThemeToggle } from "../ThemeToggle";

type PlayerProfilePageProps = {
  dictionary: GameDictionary;
  initialName?: string;
  locale: Locale;
  playerId: string;
};

type ProfileStatus = "loading" | "ready" | "error";

const ACCOUNT_TOKEN_STORAGE_KEY = "gomoku-account-token";

export function PlayerProfilePage({ dictionary, initialName, locale, playerId }: PlayerProfilePageProps) {
  const labels = dictionary.room;
  const [profile, setProfile] = useState<PlayerProfileSnapshot | null>(null);
  const [status, setStatus] = useState<ProfileStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [prevPlayerId, setPrevPlayerId] = useState(playerId);

  if (prevPlayerId !== playerId) {
    setPrevPlayerId(playerId);
    setProfile(null);
    setStatus("loading");
    setError(null);
  }
  const displayName = profile?.displayName ?? initialName ?? playerId;
  const records = profile?.recentRecords ?? [];
  const profileUrl = useMemo(() => {
    const params = new URLSearchParams({
      limit: String(PAGINATION.PLAYER_PROFILE_RECORDS),
      playerId
    });

    if (initialName?.trim()) {
      params.set("name", initialName.trim());
    }

    return `/api/profile?${params.toString()}`;
  }, [initialName, playerId]);

  const loadProfile = useCallback(() => {
    const headers: HeadersInit = {
      "accept": "application/json"
    };
    const accountToken = readAccountToken();

    if (accountToken) {
      headers.authorization = `Bearer ${accountToken}`;
    }

    void fetch(profileUrl, { headers })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Profile request failed: ${response.status}`);
        }

        return (await response.json()) as PlayerProfileSnapshot;
      })
      .then((nextProfile) => {
        setProfile(nextProfile);
        setStatus("ready");
      })
      .catch((profileError: unknown) => {
        setStatus("error");
        setError(profileError instanceof Error ? profileError.message : "Profile request failed.");
      });
  }, [profileUrl]);

  const refreshProfile = useCallback(() => {
    setStatus("loading");
    setError(null);
    loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  return (
    <main className="profile-page-shell">
      <header className="profile-page-header">
        <a className="mode-pill" href={`/${locale}`}>
          <ArrowLeft aria-hidden="true" focusable={false} />
          {dictionary.appName}
        </a>
        <div className="top-actions">
          <button className="icon-button" onClick={refreshProfile} title={labels.refreshProfile} type="button">
            <RefreshCw aria-hidden="true" focusable={false} />
          </button>
          <LocaleSwitcher currentLocale={locale} label={dictionary.controls.language} />
          <ThemeToggle labels={dictionary.controls} />
        </div>
      </header>

      <section className="profile-page-summary" aria-label={labels.profile}>
        <div className="profile-page-avatar">
          <UserRound aria-hidden="true" focusable={false} />
        </div>
        <div className="profile-page-title">
          <p className="metric-label">{labels.profile}</p>
          <h1><bdi>{displayName}</bdi></h1>
          <p>
            {profile?.identity === "registered" ? labels.account : labels.guestAccount}
            {" · "}
            <bdi dir="ltr">{playerId}</bdi>
          </p>
        </div>
      </section>

      <section className="profile-page-stats" aria-label={labels.profile}>
        <ProfileStat label={labels.gamesCount.replace("{count}", String(profile?.stats.games ?? 0))} />
        <ProfileStat label={labels.profileWins.replace("{count}", String(profile?.stats.wins ?? 0))} />
        <ProfileStat label={labels.profileLosses.replace("{count}", String(profile?.stats.losses ?? 0))} />
        <ProfileStat label={labels.profileDraws.replace("{count}", String(profile?.stats.draws ?? 0))} />
        <ProfileStat label={`${labels.recordVerified} ${profile?.stats.verified ?? 0}`} />
        <ProfileStat label={`${labels.recordPartial} ${profile?.stats.partial ?? 0}`} />
      </section>

      <section className="profile-records-section" aria-label={labels.gameRecords}>
        <div className="profile-section-header">
          <p className="metric-label">{labels.gameRecords}</p>
          <strong>{records.length}</strong>
        </div>

        {records.length > 0 ? (
          <div className="profile-record-grid">
            {records.map((record) => (
              <ProfileRecordCard key={record.gameId} labels={labels} locale={locale} playerName={displayName} record={record} />
            ))}
          </div>
        ) : (
          <p className="room-message">{status === "loading" ? labels.loading : labels.noGameRecords}</p>
        )}

        {status === "error" && error ? <p className="room-error">{error}</p> : null}
      </section>
    </main>
  );
}

function ProfileStat({ label }: { label: string }) {
  return <span>{label}</span>;
}

function ProfileRecordCard({
  labels,
  locale,
  playerName,
  record
}: {
  labels: GameDictionary["room"];
  locale: Locale;
  playerName: string;
  record: PlayerGameRecordSummary;
}) {
  const [replayMove, setReplayMove] = useState(record.moves.length);
  const currentMove = Math.min(record.moves.length, Math.max(0, replayMove));
  const replayBoard = useMemo(() => replayBoardAtMove(record.moves, currentMove), [currentMove, record.moves]);
  const lastMove = currentMove > 0 ? record.moves[currentMove - 1] : null;
  const sgf = useMemo(() => serializeProfileRecordToSgf(record, playerName), [playerName, record]);
  const sgfHref = useMemo(() => createSgfDataUrl(sgf), [sgf]);
  const sgfFileName = useMemo(() => getProfileRecordSgfFileName(record), [record]);

  return (
    <article className={`profile-record-card ${record.result}`}>
      <MiniBoard board={replayBoard} lastMove={lastMove} />
      <div className="profile-record-main">
        <strong>
          {getPlayerResultLabel(record.result, labels)}
          {" · "}
          {getFinishReasonLabel(record.finishReason, labels)}
        </strong>
        <p>
          {labels.recordOpponent.replace("{name}", record.opponentName)}
          {" · "}
          <bdi dir="ltr">{record.gameId}</bdi>
          {" · "}
          <bdi dir="ltr">{record.roomCode}</bdi>
          {" · "}
          {formatRecordTime(record.finishedAt, locale)}
        </p>
        <div className="profile-record-meta">
          <span>{labels.recordMoves.replace("{count}", String(record.moveSeq))}</span>
          <span>{getRecordStatusLabel(record.recordStatus, labels)}</span>
          <span>{record.playerSeat === "black" ? labels.blackSeat : labels.whiteSeat}</span>
        </div>
        <div className="profile-record-actions">
          <a className="mode-pill profile-record-download" download={sgfFileName} href={sgfHref}>
            <Download aria-hidden="true" focusable={false} />
            {labels.downloadSgf}
          </a>
        </div>
        <div className="profile-replay-controls">
          <button
            className="icon-button"
            disabled={currentMove <= 0}
            onClick={() => setReplayMove((value) => Math.max(0, value - 1))}
            title={labels.replayPrevious}
            type="button"
          >
            <ChevronLeft aria-hidden="true" focusable={false} />
          </button>
          <input
            aria-label={labels.replayMove
              .replace("{move}", String(currentMove))
              .replace("{total}", String(record.moves.length))}
            max={record.moves.length}
            min={0}
            onChange={(event) => setReplayMove(Number.parseInt(event.target.value, 10))}
            type="range"
            value={currentMove}
          />
          <button
            className="icon-button"
            disabled={currentMove >= record.moves.length}
            onClick={() => setReplayMove((value) => Math.min(record.moves.length, value + 1))}
            title={labels.replayNext}
            type="button"
          >
            <ChevronRight aria-hidden="true" focusable={false} />
          </button>
          <span>
            {labels.replayMove.replace("{move}", String(currentMove)).replace("{total}", String(record.moves.length))}
          </span>
        </div>
      </div>
    </article>
  );
}

function MiniBoard({ board, lastMove }: { board: Board; lastMove: Move | null }) {
  return (
    <div className="profile-mini-board" dir="ltr" aria-hidden="true">
      <BoardLines />
      {board.map((row, rowIndex) =>
        row.map((stone, colIndex) => (
          <span
            className={`profile-mini-cell${stone ? ` ${stone}` : ""}${
              lastMove?.row === rowIndex && lastMove.col === colIndex ? " last" : ""
            }`}
            key={`${rowIndex}-${colIndex}`}
          />
        ))
      )}
    </div>
  );
}

function getPlayerResultLabel(result: PlayerGameRecordResult, labels: GameDictionary["room"]): string {
  if (result === "win") {
    return labels.resultWin;
  }

  if (result === "loss") {
    return labels.resultLoss;
  }

  if (result === "draw") {
    return labels.resultDraw;
  }

  return labels.resultAbandoned;
}

function getFinishReasonLabel(reason: GameRecordFinishReason, labels: GameDictionary["room"]): string {
  if (reason === "five") {
    return labels.finishFive;
  }

  if (reason === "draw") {
    return labels.finishDraw;
  }

  if (reason === "resign") {
    return labels.finishResign;
  }

  if (reason === "disconnect") {
    return labels.finishDisconnect;
  }

  return labels.finishAbandoned;
}

function getRecordStatusLabel(status: GameRecordStatus, labels: GameDictionary["room"]): string {
  if (status === "verified") {
    return labels.recordVerified;
  }

  if (status === "conflicted") {
    return labels.recordConflicted;
  }

  return labels.recordPartial;
}

function formatRecordTime(timestamp: number, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "short"
  }).format(new Date(timestamp));
}

function readAccountToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(ACCOUNT_TOKEN_STORAGE_KEY);
}
