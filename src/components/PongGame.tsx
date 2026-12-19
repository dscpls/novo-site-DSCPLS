import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export type PongMode = 'ai' | '2p';
export type PongDifficulty = 'easy' | 'medium' | 'hard';

interface AiConfig {
  speed: number;
  deadZone: number;
  trackThresholdX: number; // Ball must be past this X when approaching AI
  errorRange: number;
  rethinkIntervalMs: number;
  usePrediction: boolean;
  recenterSpeed: number;
  aimEdgeBias: number; // Subtle offset to hit with sharper angles
}

const AI_CONFIGS: Record<PongDifficulty, AiConfig> = {
  easy: {
    speed: 2.3,
    deadZone: 24,
    trackThresholdX: 330,
    errorRange: 46,
    rethinkIntervalMs: 560,
    usePrediction: false,
    recenterSpeed: 0.7,
    aimEdgeBias: 0,
  },
  medium: {
    speed: 3.7,
    deadZone: 12,
    trackThresholdX: 160,
    errorRange: 20,
    rethinkIntervalMs: 320,
    usePrediction: true,
    recenterSpeed: 1.8,
    aimEdgeBias: 5,
  },
  hard: {
    speed: 5.4,
    deadZone: 5,
    trackThresholdX: 0,
    errorRange: 6,
    rethinkIntervalMs: 140,
    usePrediction: true,
    recenterSpeed: 3.2,
    aimEdgeBias: 13,
  },
};

const CANVAS_W = 800;
const CANVAS_H = 400;
const PADDLE_X_OFFSET = 20;
const PADDLE_W = 10;
const PADDLE_H = 80;
const BALL_SIZE = 14;
const PLAYER_SPEED = 6;
const BASE_BALL_SPEED = 3.0;
const MAX_BALL_SPEED = 8.5;
const BALL_ACCEL_FACTOR = 1.03;

/**
 * Simulates the ball path to targetX taking top/bottom wall bounces into account.
 */
function predictBallY(
  x: number,
  y: number,
  dx: number,
  dy: number,
  targetX: number,
  ballSize: number
): number {
  if (dx <= 0) return CANVAS_H / 2;

  const maxY = CANVAS_H - ballSize;
  const timeToTarget = (targetX - x) / dx;
  if (timeToTarget <= 0 || !Number.isFinite(timeToTarget)) {
    return y + ballSize / 2;
  }

  // Unfold vertical reflection across [0, maxY]
  const rawY = y + dy * timeToTarget;
  const period = 2 * maxY;
  const mod = ((rawY % period) + period) % period;
  const finalTopY = mod <= maxY ? mod : period - mod;
  return finalTopY + ballSize / 2;
}

export default function PongGame() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<PongMode>('ai');
  const [difficulty, setDifficulty] = useState<PongDifficulty>('medium');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const modeRef = useRef<PongMode>(mode);
  const difficultyRef = useRef<PongDifficulty>(difficulty);
  const labelsRef = useRef({
    p1: t('jogos.pong.player_label'),
    p2: t('jogos.pong.ai_label'),
    diff: t('jogos.pong.medium'),
  });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  useEffect(() => {
    const diffKey =
      difficulty === 'easy'
        ? 'jogos.pong.easy'
        : difficulty === 'medium'
          ? 'jogos.pong.medium'
          : 'jogos.pong.hard';
    labelsRef.current = {
      p1: mode === 'ai' ? t('jogos.pong.player_label') : t('jogos.pong.p1_label'),
      p2: mode === 'ai' ? t('jogos.pong.ai_label') : t('jogos.pong.p2_label'),
      diff: t(diffKey),
    };
  }, [mode, difficulty, t]);

  const startGame = () => {
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const ball = {
      x: CANVAS_W / 2 - BALL_SIZE / 2,
      y: CANVAS_H / 2 - BALL_SIZE / 2,
      dx: Math.random() > 0.5 ? BASE_BALL_SPEED : -BASE_BALL_SPEED,
      dy: (Math.random() - 0.5) * 2.8,
      size: BALL_SIZE,
    };
    const paddle1 = { y: CANVAS_H / 2 - PADDLE_H / 2, width: PADDLE_W, height: PADDLE_H, score: 0 };
    const paddle2 = { y: CANVAS_H / 2 - PADDLE_H / 2, width: PADDLE_W, height: PADDLE_H, score: 0 };

    const keys = { w: false, s: false, up: false, down: false };

    // AI internal state
    let aiTargetY = CANVAS_H / 2;
    let aiLastThinkTime = 0;
    let aiErrorOffset = 0;
    let aiAimBias = 0;

    const playBeep = (freq: number) => {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      try {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioContextClass();
        }
        const actx = audioCtxRef.current;
        if (actx.state === 'suspended') {
          actx.resume().catch(() => {});
        }
        const osc = actx.createOscillator();
        const gain = actx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, actx.currentTime);
        gain.gain.setValueAtTime(0.08, actx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.09);
        osc.connect(gain);
        gain.connect(actx.destination);
        osc.start();
        osc.stop(actx.currentTime + 0.09);
      } catch {
        // Ignore audio errors if blocked by browser
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'W') keys.w = true;
      if (e.key === 's' || e.key === 'S') keys.s = true;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        keys.up = true;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        keys.down = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'W') keys.w = false;
      if (e.key === 's' || e.key === 'S') keys.s = false;
      if (e.key === 'ArrowUp') keys.up = false;
      if (e.key === 'ArrowDown') keys.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const refreshAiMistake = (cfg: AiConfig) => {
      aiErrorOffset = (Math.random() - 0.5) * 2 * cfg.errorRange;
      aiAimBias = cfg.aimEdgeBias > 0 ? (Math.random() > 0.5 ? cfg.aimEdgeBias : -cfg.aimEdgeBias) : 0;
    };

    const resetBall = (towardPlayer2: boolean) => {
      ball.x = CANVAS_W / 2 - ball.size / 2;
      ball.y = CANVAS_H / 2 - ball.size / 2;
      ball.dx = towardPlayer2 ? BASE_BALL_SPEED : -BASE_BALL_SPEED;
      ball.dy = (Math.random() - 0.5) * 2.8;
      refreshAiMistake(AI_CONFIGS[difficultyRef.current]);
    };

    const paddle2X = CANVAS_W - PADDLE_X_OFFSET - paddle2.width;

    const updateAi = (now: number) => {
      const cfg = AI_CONFIGS[difficultyRef.current];
      const paddleCenter = paddle2.y + paddle2.height / 2;

      if (now - aiLastThinkTime >= cfg.rethinkIntervalMs) {
        aiLastThinkTime = now;
        refreshAiMistake(cfg);
      }

      const approaching = ball.dx > 0 && ball.x >= cfg.trackThresholdX;

      if (approaching) {
        if (cfg.usePrediction) {
          const predicted = predictBallY(
            ball.x,
            ball.y,
            ball.dx,
            ball.dy,
            paddle2X - ball.size,
            ball.size
          );
          aiTargetY = predicted + aiErrorOffset + aiAimBias;
        } else {
          aiTargetY = ball.y + ball.size / 2 + aiErrorOffset;
        }

        const delta = aiTargetY - paddleCenter;
        if (Math.abs(delta) > cfg.deadZone) {
          const step = Math.min(cfg.speed, Math.abs(delta));
          paddle2.y += Math.sign(delta) * step;
        }
      } else {
        // Gently drift back toward center while ball moves away
        const deltaCenter = CANVAS_H / 2 - paddleCenter;
        if (Math.abs(deltaCenter) > 12) {
          const step = Math.min(cfg.recenterSpeed, Math.abs(deltaCenter));
          paddle2.y += Math.sign(deltaCenter) * step;
        }
      }

      paddle2.y = Math.max(0, Math.min(CANVAS_H - paddle2.height, paddle2.y));
    };

    const loop = (now: number) => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Move Player 1 (W/S always; in AI mode ArrowUp/ArrowDown also control Player 1)
      const p1Up = keys.w || (modeRef.current === 'ai' && keys.up);
      const p1Down = keys.s || (modeRef.current === 'ai' && keys.down);
      if (p1Up && paddle1.y > 0) paddle1.y = Math.max(0, paddle1.y - PLAYER_SPEED);
      if (p1Down && paddle1.y < CANVAS_H - paddle1.height) {
        paddle1.y = Math.min(CANVAS_H - paddle1.height, paddle1.y + PLAYER_SPEED);
      }

      // Move Player 2 or AI
      if (modeRef.current === 'ai') {
        updateAi(now);
      } else {
        if (keys.up && paddle2.y > 0) paddle2.y = Math.max(0, paddle2.y - PLAYER_SPEED);
        if (keys.down && paddle2.y < CANVAS_H - paddle2.height) {
          paddle2.y = Math.min(CANVAS_H - paddle2.height, paddle2.y + PLAYER_SPEED);
        }
      }

      // Move Ball
      ball.x += ball.dx;
      ball.y += ball.dy;

      // Wall Collision
      if (ball.y <= 0) {
        ball.y = 0;
        ball.dy = Math.abs(ball.dy);
        playBeep(200);
      } else if (ball.y + ball.size >= CANVAS_H) {
        ball.y = CANVAS_H - ball.size;
        ball.dy = -Math.abs(ball.dy);
        playBeep(200);
      }

      // Paddle 1 Collision
      if (
        ball.dx < 0 &&
        ball.x <= PADDLE_X_OFFSET + paddle1.width &&
        ball.x + ball.size >= PADDLE_X_OFFSET &&
        ball.y + ball.size >= paddle1.y &&
        ball.y <= paddle1.y + paddle1.height
      ) {
        const hitPos = (ball.y + ball.size / 2 - (paddle1.y + paddle1.height / 2)) / (paddle1.height / 2);
        const speed = Math.min(MAX_BALL_SPEED, Math.abs(ball.dx) * BALL_ACCEL_FACTOR);
        ball.x = PADDLE_X_OFFSET + paddle1.width;
        ball.dx = speed;
        ball.dy = hitPos * Math.min(5.2, speed * 0.65);
        playBeep(400);
        // Trigger a fresh error check on the next AI decision cycle
        refreshAiMistake(AI_CONFIGS[difficultyRef.current]);
      }

      // Paddle 2 Collision
      if (
        ball.dx > 0 &&
        ball.x + ball.size >= paddle2X &&
        ball.x <= paddle2X + paddle2.width &&
        ball.y + ball.size >= paddle2.y &&
        ball.y <= paddle2.y + paddle2.height
      ) {
        const hitPos = (ball.y + ball.size / 2 - (paddle2.y + paddle2.height / 2)) / (paddle2.height / 2);
        const speed = Math.min(MAX_BALL_SPEED, Math.abs(ball.dx) * BALL_ACCEL_FACTOR);
        ball.x = paddle2X - ball.size;
        ball.dx = -speed;
        ball.dy = hitPos * Math.min(5.2, speed * 0.65);
        playBeep(440);
      }

      // Scoring
      if (ball.x + ball.size < 0) {
        paddle2.score++;
        playBeep(110);
        resetBall(true);
      } else if (ball.x > CANVAS_W) {
        paddle1.score++;
        playBeep(150);
        resetBall(false);
      }

      // Draw Center Dashed Net
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      for (let y = 10; y < CANVAS_H; y += 24) {
        ctx.fillRect(CANVAS_W / 2 - 2, y, 4, 12);
      }

      // Draw Labels
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(0, 223, 89, 0.65)';
      ctx.fillText(labelsRef.current.p1, CANVAS_W / 2 - 30, 26);

      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(255, 230, 0, 0.65)';
      const rightLabel =
        modeRef.current === 'ai'
          ? `${labelsRef.current.p2} · ${labelsRef.current.diff.toUpperCase()}`
          : labelsRef.current.p2;
      ctx.fillText(rightLabel, CANVAS_W / 2 + 30, 26);

      // Draw Score
      ctx.fillStyle = '#555555';
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(paddle1.score.toString(), CANVAS_W / 2 - 30, 62);
      ctx.textAlign = 'left';
      ctx.fillText(paddle2.score.toString(), CANVAS_W / 2 + 30, 62);

      // Draw Paddles
      ctx.fillStyle = '#00DF59';
      ctx.fillRect(PADDLE_X_OFFSET, paddle1.y, paddle1.width, paddle1.height);
      ctx.fillStyle = '#FFE600';
      ctx.fillRect(paddle2X, paddle2.y, paddle2.width, paddle2.height);

      // Draw Ball
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ball.x, ball.y, ball.size, ball.size);

      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationId);
    };
  }, [isPlaying]);

  const difficulties: { id: PongDifficulty; label: string; activeClass: string }[] = [
    { id: 'easy', label: t('jogos.pong.easy'), activeClass: 'bg-[#00DF59] text-black font-bold' },
    { id: 'medium', label: t('jogos.pong.medium'), activeClass: 'bg-[#FFE600] text-black font-bold' },
    { id: 'hard', label: t('jogos.pong.hard'), activeClass: 'bg-[#FF3B30] text-white font-bold' },
  ];

  return (
    <div className="w-full flex flex-col space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-3">
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-xs text-[#E0E0E0]/80">
            {mode === 'ai' ? (
              <>
                {t('jogos.pong.player_label')} (<span className="text-[#00DF59] font-bold">W / S · ↑ / ↓</span>) vs{' '}
                <span className="text-[#FFE600] font-bold">{t('jogos.pong.ai_label')}</span>
              </>
            ) : (
              <>
                {t('jogos.pong.p1_label')} (<span className="text-[#00DF59] font-bold">W / S</span>) ·{' '}
                {t('jogos.pong.p2_label')} (<span className="text-[#FFE600] font-bold">↑ / ↓</span>)
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {/* Mode Toggle */}
          <div className="flex items-center p-0.5 bg-[#080706] border border-[#FFFFFF]/15 uppercase">
            <button
              type="button"
              onClick={() => setMode('ai')}
              className={`px-3 py-1.5 transition-colors ${
                mode === 'ai' ? 'bg-white text-black font-bold' : 'text-[#E0E0E0]/70 hover:text-white'
              }`}
            >
              {t('jogos.pong.mode_ai')}
            </button>
            <button
              type="button"
              onClick={() => setMode('2p')}
              className={`px-3 py-1.5 transition-colors ${
                mode === '2p' ? 'bg-white text-black font-bold' : 'text-[#E0E0E0]/70 hover:text-white'
              }`}
            >
              {t('jogos.pong.mode_2p')}
            </button>
          </div>

          {/* Difficulty Selector (only in AI mode) */}
          {mode === 'ai' && (
            <div className="flex items-center p-0.5 bg-[#080706] border border-[#FFFFFF]/15 uppercase">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDifficulty(d.id)}
                  className={`px-2.5 py-1.5 transition-colors ${
                    difficulty === d.id ? d.activeClass : 'text-[#E0E0E0]/70 hover:text-white'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}

          {!isPlaying ? (
            <button
              type="button"
              onClick={startGame}
              className="bg-[#00DF59] text-black font-mono font-bold text-xs uppercase px-4 py-2 hover:bg-[#FFE600] transition-colors"
            >
              {t('jogos.pong.start')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="border border-[#FFFFFF]/20 text-[#E0E0E0] hover:text-white font-mono text-xs uppercase px-4 py-2 transition-colors"
            >
              {t('jogos.pong.stop')}
            </button>
          )}
        </div>
      </div>

      <div className="w-full bg-[#050505] border border-[#FFFFFF]/15 aspect-[2/1] relative overflow-hidden">
        {!isPlaying ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-4">
            <span className="font-mono text-xs text-[#E0E0E0]/65 uppercase tracking-wider">
              {mode === 'ai' ? t('jogos.pong.subtitle_ai') : t('jogos.pong.subtitle_2p')}
            </span>

            {mode === 'ai' && (
              <div className="flex items-center gap-2 font-mono text-xs uppercase">
                {difficulties.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDifficulty(d.id)}
                    className={`px-3.5 py-1.5 border transition-colors ${
                      difficulty === d.id
                        ? `${d.activeClass} border-transparent`
                        : 'border-[#FFFFFF]/20 text-[#E0E0E0]/75 hover:border-white hover:text-white'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={startGame}
              className="bg-[#00DF59] text-black font-mono font-bold text-xs uppercase px-6 py-2.5 hover:bg-[#FFE600] transition-colors"
            >
              {t('jogos.pong.start')}
            </button>
          </div>
        ) : (
          <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} className="w-full h-full block" />
        )}
      </div>
    </div>
  );
}
