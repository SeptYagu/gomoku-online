import type { Point } from "@/game/types";
import { BOARD_SIZE } from "@/lib/constants";

// Every SVG unit spans one hit target. Line intersections and stars are at its centre.
const GRID_LINES = Array.from({ length: BOARD_SIZE }, (_, index) =>
  `M.5 ${index + 0.5}h${BOARD_SIZE - 1} M${index + 0.5} .5v${BOARD_SIZE - 1}`
).join(" ");

const STAR_POINTS: Point[] = [
  { row: 3, col: 3 },
  { row: 3, col: 7 },
  { row: 3, col: 11 },
  { row: 7, col: 3 },
  { row: 7, col: 7 },
  { row: 7, col: 11 },
  { row: 11, col: 3 },
  { row: 11, col: 7 },
  { row: 11, col: 11 }
];

export function BoardLines() {
  return (
    <svg className="board-lines" viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`} aria-hidden="true">
      <path d={GRID_LINES} vectorEffect="non-scaling-stroke" />
      {STAR_POINTS.map(({ row, col }) => (
        <circle className="board-star" key={`${row}:${col}`} cx={col + 0.5} cy={row + 0.5} r=".095" />
      ))}
    </svg>
  );
}
