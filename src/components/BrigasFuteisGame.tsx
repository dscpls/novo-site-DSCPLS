import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export type FightMode = 'ai' | '2p';
export type FightDifficulty = 'easy' | 'medium' | 'hard';

interface FighterState {
  x: number;
  hp: number;
  punching: boolean;
  hit: boolean;
  facing: number;
}

interface FightAiConfig {
  moveSpeed: number;
  preferredRange: number;
  punchRange: number;
  reactionMs: number;
  cooldownMinMs: number;
  cooldownMaxMs: number;
  aggression: number; // Probability to engage / swing
  retreatAfterHitMs: number;
  dodgeChance: number; // Probability to step back when P1 swings
}

const FIGHT_AI_CONFIGS: Record<FightDifficulty, FightAiConfig> = {
  easy: {
    moveSpeed: 20,
    preferredRange: 13,
    punchRange: 14.5,
    reactionMs: 380,
    cooldownMinMs: 900,
    cooldownMaxMs: 1400,
    aggression: 0.48,
    retreatAfterHitMs: 550,
    dodgeChance: 0.1,
  },
  medium: {
    moveSpeed: 30,
    preferredRange: 12,
    punchRange: 14.8,
    reactionMs: 220,
    cooldownMinMs: 520,
    cooldownMaxMs: 880,
    aggression: 0.72,
    retreatAfterHitMs: 360,
    dodgeChance: 0.35,
  },
  hard: {
    moveSpeed: 39,
    preferredRange: 11.5,
    punchRange: 15,
    reactionMs: 110,
    cooldownMinMs: 320,
    cooldownMaxMs: 560,
    aggression: 0.92,
    retreatAfterHitMs: 220,
    dodgeChance: 0.65,
  },
};

const INITIAL_P1: FighterState = { x: 20, hp: 100, punching: false, hit: false, facing: 1 };
const INITIAL_P2: FighterState = { x: 70, hp: 100, punching: false, hit: false, facing: -1 };

interface BrigasFuteisGameProps {
  mode?: FightMode;
  difficulty?: FightDifficulty;
}

export default function BrigasFuteisGame({
  mode = 'ai',
  difficulty = 'medium',
}: BrigasFuteisGameProps) {
  const { t } = useLanguage();
  const [p1, setP1] = useState<FighterState>(INITIAL_P1);
  const [p2, setP2] = useState<FighterState>(INITIAL_P2);
  const [winner, setWinner] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const keys = useRef<{ [key: string]: boolean }>({});
  const audioCtxRef = useRef<AudioContext | null>(null);
  const modeRef = useRef<FightMode>(mode);
  const difficultyRef = useRef<FightDifficulty>(difficulty);
  const resetFlagRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
    resetFlagRef.current = true;
    setP1(INITIAL_P1);
    setP2(INITIAL_P2);
    setWinner(0);
  }, [mode, difficulty]);

  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const playSound = (type: 'punch' | 'hit' | 'win') => {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'punch') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'win') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.setValueAtTime(600, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(800, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch {
      // Ignore audio errors if blocked
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (
        e.code === 'Space' ||
        e.code === 'ArrowLeft' ||
        e.code === 'ArrowRight' ||
        e.code === 'ArrowUp' ||
        e.code === 'ArrowDown'
      ) {
        e.preventDefault();
      }
      keys.current[e.code] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let animationId: number;
    let lastTime = performance.now();

    let s1: FighterState = { ...INITIAL_P1 };
    let s2: FighterState = { ...INITIAL_P2 };
    let matchWinner = 0;

    let p1PunchUntil = 0;
    let p1HitUntil = 0;
    let p1CooldownUntil = 0;

    let p2PunchUntil = 0;
    let p2HitUntil = 0;
    let p2CooldownUntil = 0;

    // AI timers/state
    let aiNextDecisionAt = 0;
    let aiMoveDir: -1 | 0 | 1 = 0;
    let aiRetreatUntil = 0;
    let aiWantsPunch = false;
    let aiLastSawP1Punch = false;

    const resetLocalState = () => {
      s1 = { ...INITIAL_P1 };
      s2 = { ...INITIAL_P2 };
      matchWinner = 0;
      p1PunchUntil = 0;
      p1HitUntil = 0;
      p1CooldownUntil = 0;
      p2PunchUntil = 0;
      p2HitUntil = 0;
      p2CooldownUntil = 0;
      aiNextDecisionAt = 0;
      aiMoveDir = 0;
      aiRetreatUntil = 0;
      aiWantsPunch = false;
      aiLastSawP1Punch = false;
      resetFlagRef.current = false;
    };

    const loop = (time: number) => {
      animationId = requestAnimationFrame(loop);
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      if (resetFlagRef.current) {
        resetLocalState();
      }

      if (matchWinner !== 0) return;

      const playerSpeed = 40 * dt;
      const distance = Math.abs(s1.x - s2.x);

      const prevP1Snapshot = `${s1.x.toFixed(2)}|${s1.hp}|${s1.punching}|${s1.hit}|${s1.facing}`;
      const prevP2Snapshot = `${s2.x.toFixed(2)}|${s2.hp}|${s2.punching}|${s2.hit}|${s2.facing}`;

      // Clear timed states
      if (s1.punching && time >= p1PunchUntil) s1.punching = false;
      if (s1.hit && time >= p1HitUntil) s1.hit = false;
      if (s2.punching && time >= p2PunchUntil) s2.punching = false;
      if (s2.hit && time >= p2HitUntil) s2.hit = false;

      // P1 Input (in AI mode, arrows also work for P1 for convenience)
      const p1Left = keys.current['KeyA'] || (modeRef.current === 'ai' && keys.current['ArrowLeft']);
      const p1Right = keys.current['KeyD'] || (modeRef.current === 'ai' && keys.current['ArrowRight']);
      const p1PunchKey =
        keys.current['Space'] ||
        (modeRef.current === 'ai' && (keys.current['Enter'] || keys.current['NumpadEnter']));

      if (!s1.punching && !s1.hit) {
        if (p1Left) {
          s1.x = Math.max(0, s1.x - playerSpeed);
          s1.facing = -1;
        }
        if (p1Right) {
          s1.x = Math.min(s2.x - 5, s1.x + playerSpeed);
          s1.facing = 1;
        }
        if (p1PunchKey && time >= p1CooldownUntil) {
          s1.punching = true;
          p1PunchUntil = time + 220;
          p1CooldownUntil = time + 320;
          playSound('punch');

          if (distance < 15 && s1.facing === 1) {
            s2.hp = Math.max(0, s2.hp - 10);
            s2.hit = true;
            s2.punching = false;
            p2HitUntil = time + 280;
            s2.x = Math.min(90, s2.x + 5);
            playSound('hit');
            if (s2.hp <= 0) {
              matchWinner = 1;
              playSound('win');
              setWinner(1);
            }
          }
        }
      }

      // P2 Controls (AI or 2P local)
      if (matchWinner === 0 && !s2.punching && !s2.hit) {
        if (modeRef.current === 'ai') {
          const cfg = FIGHT_AI_CONFIGS[difficultyRef.current];
          const aiSpeed = cfg.moveSpeed * dt;

          // React when player starts swinging
          if (s1.punching && !aiLastSawP1Punch) {
            if (distance < 19 && Math.random() < cfg.dodgeChance) {
              aiRetreatUntil = time + cfg.retreatAfterHitMs;
              aiMoveDir = 1;
              aiWantsPunch = false;
            }
          }
          aiLastSawP1Punch = s1.punching;

          if (time >= aiNextDecisionAt) {
            aiNextDecisionAt = time + cfg.reactionMs + Math.random() * 120;

            if (time < aiRetreatUntil) {
              aiMoveDir = 1;
              aiWantsPunch = false;
            } else if (distance > cfg.punchRange) {
              // Close distance toward player (with slight hesitation on lower difficulties)
              aiMoveDir = Math.random() < cfg.aggression + 0.15 ? -1 : 0;
              aiWantsPunch = false;
            } else {
              // Inside punch range
              if (time >= p2CooldownUntil && Math.random() < cfg.aggression) {
                aiWantsPunch = true;
                aiMoveDir = 0;
              } else if (distance < 8.5) {
                aiMoveDir = 1;
                aiWantsPunch = false;
              } else {
                aiMoveDir = Math.random() < 0.35 ? 1 : 0;
                aiWantsPunch = false;
              }
            }
          }

          // Execute AI movement
          if (aiMoveDir === -1) {
            s2.x = Math.max(s1.x + 5, s2.x - aiSpeed);
            s2.facing = -1;
          } else if (aiMoveDir === 1) {
            s2.x = Math.min(90, s2.x + aiSpeed);
            s2.facing = -1;
          } else {
            s2.facing = -1;
          }

          // Execute AI punch
          if (aiWantsPunch && time >= p2CooldownUntil && distance <= cfg.punchRange + 1.5) {
            aiWantsPunch = false;
            s2.punching = true;
            s2.facing = -1;
            p2PunchUntil = time + 220;
            const cooldown =
              cfg.cooldownMinMs + Math.random() * (cfg.cooldownMaxMs - cfg.cooldownMinMs);
            p2CooldownUntil = time + cooldown;
            playSound('punch');

            if (distance < 15 && s2.facing === -1) {
              s1.hp = Math.max(0, s1.hp - 10);
              s1.hit = true;
              s1.punching = false;
              p1HitUntil = time + 280;
              s1.x = Math.max(0, s1.x - 5);
              playSound('hit');
              if (Math.random() < 0.5) {
                aiRetreatUntil = time + cfg.retreatAfterHitMs;
              }
              if (s1.hp <= 0) {
                matchWinner = 2;
                playSound('win');
                setWinner(2);
              }
            }
          }
        } else {
          // Local 2P controls
          if (keys.current['ArrowLeft']) {
            s2.x = Math.max(s1.x + 5, s2.x - playerSpeed);
            s2.facing = -1;
          }
          if (keys.current['ArrowRight']) {
            s2.x = Math.min(90, s2.x + playerSpeed);
            s2.facing = 1;
          }
          if ((keys.current['Enter'] || keys.current['NumpadEnter']) && time >= p2CooldownUntil) {
            s2.punching = true;
            p2PunchUntil = time + 220;
            p2CooldownUntil = time + 320;
            playSound('punch');

            if (distance < 15 && s2.facing === -1) {
              s1.hp = Math.max(0, s1.hp - 10);
              s1.hit = true;
              s1.punching = false;
              p1HitUntil = time + 280;
              s1.x = Math.max(0, s1.x - 5);
              playSound('hit');
              if (s1.hp <= 0) {
                matchWinner = 2;
                playSound('win');
                setWinner(2);
              }
            }
          }
        }
      }

      const nextP1Snapshot = `${s1.x.toFixed(2)}|${s1.hp}|${s1.punching}|${s1.hit}|${s1.facing}`;
      const nextP2Snapshot = `${s2.x.toFixed(2)}|${s2.hp}|${s2.punching}|${s2.hit}|${s2.facing}`;

      if (nextP1Snapshot !== prevP1Snapshot) setP1({ ...s1 });
      if (nextP2Snapshot !== prevP2Snapshot) setP2({ ...s2 });
    };

    animationId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleRematch = () => {
    resetFlagRef.current = true;
    setP1(INITIAL_P1);
    setP2(INITIAL_P2);
    setWinner(0);
  };

  const diffLabel =
    difficulty === 'easy'
      ? t('jogos.pong.easy')
      : difficulty === 'medium'
        ? t('jogos.pong.medium')
        : t('jogos.pong.hard');

  const p2Label = mode === 'ai' ? `GEBRIEL · IA (${diffLabel.toUpperCase()})` : 'GEBRIEL';
  const winnerText =
    winner === 1 ? t('jogos.fight.p1_wins') : t('jogos.fight.p2_wins');

  return (
    <div className="absolute inset-0 w-full h-full flex justify-center items-center pointer-events-none select-none">
      <div className="absolute top-[8%] w-[84%] flex justify-between z-50 text-white font-vt323 text-lg sm:text-2xl gap-4">
        <div className="flex flex-col items-start gap-1 w-[44%]">
          <span className="truncate max-w-full">
            HENRIZ [{p1.hp}] {mode === 'ai' ? `(${t('jogos.pong.player_label')})` : ''}
          </span>
          <div className="h-4 bg-red-900 w-full border border-white">
            <div
              className="h-full bg-[#ff3e3e] transition-all duration-100"
              style={{ width: `${p1.hp}%` }}
            />
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 w-[44%]">
          <span className="truncate max-w-full">
            [{p2.hp}] {p2Label}
          </span>
          <div className="h-4 bg-blue-900 w-full border border-white flex justify-end">
            <div
              className="h-full bg-[#00ffff] transition-all duration-100"
              style={{ width: `${p2.hp}%` }}
            />
          </div>
        </div>
      </div>

      {winner !== 0 && (
        <div className="absolute inset-0 z-[60] flex flex-col justify-center items-center bg-black/80 px-4 text-center">
          <h1 className="text-[#ff3e3e] text-4xl sm:text-6xl font-vt323 tracking-widest animate-[jit2_0.1s_infinite]">
            {winnerText}
          </h1>
          <button
            type="button"
            className="mt-8 pointer-events-auto border-2 border-white text-white px-6 py-2 text-2xl hover:bg-white hover:text-black font-vt323 transition-colors"
            onClick={handleRematch}
          >
            {t('jogos.fight.rematch')}
          </button>
        </div>
      )}

      {/* Mobile Touch Controls */}
      {isMobile && winner === 0 && (
        <div className="absolute inset-0 pointer-events-none z-[80] flex justify-between items-end pb-[8%] px-[4%]">
          {/* P1 Controls */}
          <div className="flex gap-2">
            <div className="flex bg-white/10 rounded-full border-2 border-white/30 backdrop-blur-sm pointer-events-auto overflow-hidden">
              <button
                type="button"
                className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent text-white font-bold text-xl active:bg-white/30 touch-none"
                onTouchStart={(e) => {
                  e.preventDefault();
                  keys.current['KeyA'] = true;
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  keys.current['KeyA'] = false;
                }}
              >
                ◄
              </button>
              <div className="w-[2px] bg-white/30" />
              <button
                type="button"
                className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent text-white font-bold text-xl active:bg-white/30 touch-none"
                onTouchStart={(e) => {
                  e.preventDefault();
                  keys.current['KeyD'] = true;
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  keys.current['KeyD'] = false;
                }}
              >
                ►
              </button>
            </div>
            <button
              type="button"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ff3e3e]/40 border-2 border-[#ff3e3e] text-white font-bold pointer-events-auto active:bg-[#ff3e3e]/80 backdrop-blur-sm touch-none"
              onTouchStart={(e) => {
                e.preventDefault();
                keys.current['Space'] = true;
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                keys.current['Space'] = false;
              }}
            >
              👊
            </button>
          </div>

          {/* P2 Controls (only in 2P mode) */}
          {mode === '2p' && (
            <div className="flex gap-2">
              <button
                type="button"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#00ffff]/40 border-2 border-[#00ffff] text-white font-bold pointer-events-auto active:bg-[#00ffff]/80 backdrop-blur-sm touch-none"
                onTouchStart={(e) => {
                  e.preventDefault();
                  keys.current['Enter'] = true;
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  keys.current['Enter'] = false;
                }}
              >
                👊
              </button>
              <div className="flex bg-white/10 rounded-full border-2 border-white/30 backdrop-blur-sm pointer-events-auto overflow-hidden">
                <button
                  type="button"
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent text-white font-bold text-xl active:bg-white/30 touch-none"
                  onTouchStart={(e) => {
                    e.preventDefault();
                    keys.current['ArrowLeft'] = true;
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    keys.current['ArrowLeft'] = false;
                  }}
                >
                  ◄
                </button>
                <div className="w-[2px] bg-white/30" />
                <button
                  type="button"
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent text-white font-bold text-xl active:bg-white/30 touch-none"
                  onTouchStart={(e) => {
                    e.preventDefault();
                    keys.current['ArrowRight'] = true;
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    keys.current['ArrowRight'] = false;
                  }}
                >
                  ►
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* P1 Character */}
      <div
        className="w-[10%] h-[42%] absolute bottom-[18%] clip-polygon-[20%_0,80%_0,100%_100%,0_100%] bg-[#ff3e3e] transition-transform duration-75"
        style={{
          left: `${p1.x}%`,
          transform: `scaleX(${p1.facing}) ${p1.punching ? 'rotate(30deg) scale(1.1)' : ''} ${p1.hit ? 'rotate(-15deg) opacity-[0.5]' : ''}`,
        }}
      />

      {/* P2 Character */}
      <div
        className="w-[10%] h-[42%] absolute bottom-[18%] clip-polygon-[20%_0,80%_0,100%_100%,0_100%] bg-[#00ffff] transition-transform duration-75"
        style={{
          left: `${p2.x}%`,
          transform: `scaleX(${-p2.facing}) ${p2.punching ? 'rotate(-30deg) scale(1.1)' : ''} ${p2.hit ? 'rotate(15deg) opacity-[0.5]' : ''}`,
        }}
      />

      <h2 className="absolute top-[28%] text-4xl sm:text-[5rem] text-white drop-shadow-[5px_5px_0_#000] font-vt323 z-40 opacity-70 pointer-events-none">
        BRIGAS FÚTEIS
      </h2>
    </div>
  );
}
