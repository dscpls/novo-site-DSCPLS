import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PartyPopper, Sparkles, Music, Disc3, Play, ArrowUpRight, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const LIXO_BRASILEIRO_RELEASE_MS = new Date('2026-12-20T00:00:00-03:00').getTime();
export const LIXO_BRASILEIRO_URL = 'https://unitedmasters.com/m/lixo-brasileiro';

interface TimeLeft {
  isReleased: boolean;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getTimeLeft(): TimeLeft {
  const diff = LIXO_BRASILEIRO_RELEASE_MS - Date.now();
  if (diff <= 0) {
    return {
      isReleased: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    isReleased: false,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function LixoBrasileiroPromo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const ctaLabel = timeLeft.isReleased ? t('lixo.cta_live') : t('lixo.cta_pre');

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full max-w-3xl mb-6 relative overflow-hidden border-2 border-[#00DF59] bg-gradient-to-r from-[#00DF59]/15 via-[#FFE600]/15 to-[#00DF59]/15 p-4 shadow-[0_0_30px_rgba(0,223,89,0.2)]"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <motion.div
              animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 bg-[#FFE600] text-black flex items-center justify-center shrink-0 shadow-md"
            >
              {timeLeft.isReleased ? <PartyPopper size={20} /> : <Sparkles size={20} />}
            </motion.div>
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFE600]">
                {timeLeft.isReleased
                  ? t('lixo.badge_live')
                  : `${t('lixo.compact_pre')} · ${timeLeft.days}D ${timeLeft.hours}H ${timeLeft.minutes}M ${timeLeft.seconds}S`}
              </div>
              <div className="font-title font-black text-base sm:text-lg text-white uppercase tracking-tight">
                {timeLeft.isReleased ? t('lixo.compact_live') : 'LIXO BRASILEIRO · 20/12'}
              </div>
            </div>
          </div>

          {timeLeft.isReleased ? (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href={LIXO_BRASILEIRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#00DF59] hover:bg-[#FFE600] text-black font-mono font-black text-xs uppercase px-5 py-3 tracking-wider transition-colors shadow-lg shrink-0"
            >
              <Play size={14} fill="black" />
              <span>{ctaLabel}</span>
              <ArrowUpRight size={14} />
            </motion.a>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="shrink-0">
              <Link
                to="/presave"
                className="inline-flex items-center justify-center gap-2 bg-[#FFE600] hover:bg-[#00DF59] text-black font-mono font-black text-xs uppercase px-5 py-3 tracking-wider transition-colors shadow-lg"
              >
                <Sparkles size={14} />
                <span>{ctaLabel}</span>
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full relative overflow-hidden border-2 border-[#FFE600] bg-[#111111] shadow-[0_0_50px_rgba(255,230,0,0.16)]"
    >
      {/* Festive animated color aura */}
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 bg-gradient-to-br from-[#00DF59]/20 via-transparent to-[#FFE600]/20 pointer-events-none"
      />

      {/* Floating celebratory icons */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 15, -10, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-14 right-10 text-[#FFE600]/50 pointer-events-none"
      >
        <Star size={28} fill="currentColor" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -15, 15, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-8 right-24 text-[#00DF59]/45 pointer-events-none"
      >
        <Music size={30} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-20 right-44 text-[#FFE600]/40 pointer-events-none"
      >
        <Sparkles size={22} />
      </motion.div>

      {/* Top joyful animated ribbon */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-gradient-to-r from-[#FFE600] via-[#00DF59] to-[#FFE600] text-black font-mono text-xs font-black uppercase tracking-widest">
        <div className="flex items-center gap-2.5">
          <motion.span
            animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="inline-flex"
          >
            <PartyPopper size={16} />
          </motion.span>
          <span>{timeLeft.isReleased ? t('lixo.badge_live') : t('lixo.badge_pre')}</span>
        </div>

        <div className="flex items-center gap-2">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="inline-flex"
          >
            <Disc3 size={16} />
          </motion.span>
          <span>20 / 12</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.12, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-12 h-12 bg-[#00DF59] text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,223,89,0.5)]"
            >
              <Music size={24} />
            </motion.div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-none">
              <span className="text-[#FFE600]">LIXO</span>{' '}
              <span className="text-[#00DF59]">BRASILEIRO</span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-white/95 font-sans leading-relaxed">
            {timeLeft.isReleased ? t('lixo.desc_live') : t('lixo.desc_pre')}
          </p>

          {/* Joyful bouncing equalizer */}
          <div className="flex items-end gap-1.5 h-5 pt-1" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.7, 0.95].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.35, h, 0.35] }}
                transition={{
                  duration: 0.75 + i * 0.08,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`w-1.5 h-full origin-bottom ${
                  i % 2 === 0 ? 'bg-[#00DF59]' : 'bg-[#FFE600]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Countdown + Big Animated CTA */}
        <div className="flex flex-col items-stretch sm:items-end gap-5 w-full lg:w-auto shrink-0">
          {!timeLeft.isReleased && (
            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full sm:w-auto">
              {[
                { val: timeLeft.days, label: t('lixo.days') },
                { val: timeLeft.hours, label: t('lixo.hours') },
                { val: timeLeft.minutes, label: t('lixo.mins') },
                { val: timeLeft.seconds, label: t('lixo.secs') },
              ].map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  animate={{ y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-[#080706] border-2 border-[#00DF59]/50 px-3 py-2.5 text-center min-w-[64px]"
                >
                  <div className="font-mono font-black text-xl sm:text-2xl text-[#FFE600] tabular-nums leading-none">
                    {unit.val}
                  </div>
                  <div className="font-mono text-[10px] text-[#E0E0E0]/75 uppercase tracking-wider mt-1">
                    {unit.label}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {timeLeft.isReleased ? (
            <motion.a
              whileHover={{ scale: 1.05, rotate: [-0.5, 0.5, 0] }}
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  '0 0 0px rgba(0,223,89,0.4)',
                  '0 0 28px rgba(0,223,89,0.75)',
                  '0 0 0px rgba(0,223,89,0.4)',
                ],
              }}
              transition={{ boxShadow: { duration: 1.8, repeat: Infinity } }}
              href={LIXO_BRASILEIRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#00DF59] hover:bg-[#FFE600] text-black font-mono font-black text-sm md:text-base px-8 py-4 uppercase tracking-wider transition-colors"
            >
              <Play size={18} fill="black" />
              <span>{ctaLabel}</span>
              <ArrowUpRight size={18} />
            </motion.a>
          ) : (
            <motion.div
              whileHover={{ scale: 1.05, rotate: [-0.5, 0.5, 0] }}
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  '0 0 0px rgba(255,230,0,0.4)',
                  '0 0 28px rgba(255,230,0,0.75)',
                  '0 0 0px rgba(255,230,0,0.4)',
                ],
              }}
              transition={{ boxShadow: { duration: 1.8, repeat: Infinity } }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/presave"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FFE600] hover:bg-[#00DF59] text-black font-mono font-black text-sm md:text-base px-8 py-4 uppercase tracking-wider transition-colors"
              >
                <Sparkles size={18} />
                <span>{ctaLabel}</span>
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
