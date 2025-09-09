import { Box } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  GAME_HEIGHT,
  PADDLE_HEIGHT,
  PADDLE_WIDTH,
  PADDLE_MARGIN_BOTTOM,
  BRICK_HEIGHT,
  BRICK_WIDTH,
  BRICK_MIN_SPEED,
  BRICK_MAX_SPEED,
  SPAWN_MIN_MS,
  SPAWN_MAX_MS,
  CATCH_ZONE_OFFSET,
} from "../constants";
import {type WordBrick } from "../types";
import { clamp, rand, uid } from "./utils";
import Paddle from "./Paddle";
import Brick from "./Brick";
import { demoWords } from "../words";

type Props = {
  onCollect: (word: string) => void;
};

export default function Game({ onCollect }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [areaWidth, setAreaWidth] = useState(800);

  // reactive “painted” state for UI
  const [bricks, setBricks] = useState<WordBrick[]>([]);
  const [paddleX, setPaddleX] = useState(0);

  // non-reactive refs used by the engine (avoid stale closures)
  const bricksRef = useRef<WordBrick[]>([]);
  const paddleXRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const spawnTimerRef = useRef(0);
  const nextSpawnInRef = useRef(rand(SPAWN_MIN_MS, SPAWN_MAX_MS));

  // sizing
  useEffect(() => {
    const measure = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) setAreaWidth(Math.floor(rect.width));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // mouse control: map mouse x to paddle position
  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const relX = e.clientX - rect.left - PADDLE_WIDTH / 2;
      const clamped = clamp(relX, 0, rect.width - PADDLE_WIDTH);
      paddleXRef.current = clamped;
      setPaddleX(clamped);
    },
    [setPaddleX],
  );

  // spawn a new brick
  const spawnBrick = useCallback(() => {
    const w = BRICK_WIDTH;
    const x = rand(0, Math.max(1, areaWidth - w));
    const b: WordBrick = {
      id: uid(),
      word: demoWords[Math.floor(rand(0, demoWords.length))],
      x,
      y: -BRICK_HEIGHT,
      width: BRICK_WIDTH,
      height: BRICK_HEIGHT,
      speed: rand(BRICK_MIN_SPEED, BRICK_MAX_SPEED),
    };
    bricksRef.current.push(b);
    setBricks([...bricksRef.current]); // paint new one
  }, [areaWidth]);

  // engine loop (raf)
  useEffect(() => {
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000; // seconds
      last = now;

      // spawn logic
      spawnTimerRef.current += dt * 1000;
      if (spawnTimerRef.current >= nextSpawnInRef.current) {
        spawnTimerRef.current = 0;
        nextSpawnInRef.current = rand(SPAWN_MIN_MS, SPAWN_MAX_MS);
        spawnBrick();
      }

      // update bricks positions
      const paddleY = GAME_HEIGHT - PADDLE_MARGIN_BOTTOM - PADDLE_HEIGHT;
      const px1 = paddleXRef.current;
      const px2 = px1 + PADDLE_WIDTH;

      let changed = false;
      const kept: WordBrick[] = [];

      for (const b of bricksRef.current) {
        b.y += b.speed * dt;

        const by2 = b.y + b.height;
        const bx1 = b.x;
        const bx2 = b.x + b.width;

        const nearCatchZone = by2 >= GAME_HEIGHT - CATCH_ZONE_OFFSET;
        const overlapX = !(bx2 < px1 || bx1 > px2);
        const hitsPaddle = by2 >= paddleY && overlapX;

        if (nearCatchZone && hitsPaddle) {
          // collect!
          onCollect(b.word);
          changed = true;
          continue; // drop it
        }

        if (b.y <= GAME_HEIGHT) {
          kept.push(b);
        } else {
          // missed; just drop it
          changed = true;
        }
      }

      if (changed) {
        bricksRef.current = kept;
        setBricks([...kept]);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onCollect, spawnBrick]);

  return (
    <Box
      ref={containerRef}
      onMouseMove={onMouseMove}
      sx={{
        flex: 1,
        height: GAME_HEIGHT,
        position: "relative",
        // bgcolor: "grey.900",
        bgcolor: 'black',
        borderRadius: 2,
        overflow: "hidden",
        cursor: "none", // optional: hide cursor for arcade feel
      }}
    >
      {bricks.map((b) => (
        <Brick key={b.id} b={b} />
      ))}
      <Paddle x={paddleX} areaWidth={areaWidth} />
    </Box>
  );
}
