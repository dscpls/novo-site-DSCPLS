import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Disc3, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LIXO_BRASILEIRO_URL } from '../components/LixoBrasileiroPromo';

export default function Presave() {
  const { t } = useLanguage();

  useEffect(() => {
    window.location.replace(LIXO_BRASILEIRO_URL);
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-16 space-y-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 bg-[#FFE600] text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,230,0,0.4)]"
      >
        <Disc3 size={32} />
      </motion.div>

      <div className="space-y-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
          <span className="text-[#FFE600]">LIXO</span>{' '}
          <span className="text-[#00DF59]">BRASILEIRO</span>
        </h1>
        <p className="font-mono text-xs sm:text-sm text-[#E0E0E0]/80 uppercase tracking-widest">
          {t('lixo.redirecting')}
        </p>
      </div>

      <a
        href={LIXO_BRASILEIRO_URL}
        className="inline-flex items-center gap-2 bg-[#00DF59] hover:bg-[#FFE600] text-black font-mono font-bold text-xs uppercase px-6 py-3.5 tracking-wider transition-colors"
      >
        <span>{t('lixo.redirect_manual')}</span>
        <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
