import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  FAQ_ALL_LABEL,
  FAQ_CATEGORIES,
  type FaqAnswerContent,
  type FaqCategoryId,
  type FaqLang,
  type FaqToken,
} from '../data/faqData';

function renderToken(token: FaqToken, idx: number) {
  if (token.type === 'text') {
    return <React.Fragment key={idx}>{token.value}</React.Fragment>;
  }
  if (token.type === 'bold') {
    return (
      <strong key={idx} className="text-white font-bold">
        {token.value}
      </strong>
    );
  }
  if (token.external) {
    const isMail = token.to.startsWith('mailto:');
    return (
      <a
        key={idx}
        href={token.to}
        target={isMail ? undefined : '_blank'}
        rel={isMail ? undefined : 'noopener noreferrer'}
        className="text-[#00DF59] hover:underline break-words"
      >
        {token.label}
      </a>
    );
  }
  return (
    <Link key={idx} to={token.to} className="text-[#FFE600] hover:underline">
      {token.label}
    </Link>
  );
}

function FaqAnswer({ content }: { content: FaqAnswerContent }) {
  return (
    <div className="space-y-3">
      {content.paragraphs.map((paragraph, pIdx) => (
        <p key={pIdx}>{paragraph.map((token, tIdx) => renderToken(token, tIdx))}</p>
      ))}
      {content.bullets && content.bullets.length > 0 && (
        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#00DF59]">
          {content.bullets.map((bullet, bIdx) => (
            <li key={bIdx}>
              <strong className="text-white font-bold">{bullet.label}</strong>{' '}
              {bullet.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Faq() {
  const { t, lang } = useLanguage();
  const activeLang: FaqLang = lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'pt';

  const [activeCategory, setActiveCategory] = useState<'all' | FaqCategoryId>('all');
  const [openNumber, setOpenNumber] = useState<number | null>(null);

  const totalCount = FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

  const visibleCategories =
    activeCategory === 'all'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const toggleAccordion = (num: number) => {
    setOpenNumber((prev) => (prev === num ? null : num));
  };

  const handleSelectCategory = (catId: 'all' | FaqCategoryId) => {
    setActiveCategory(catId);
    setOpenNumber(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto pb-24 space-y-10">
      {/* Header */}
      <div className="border-b-2 border-[#FFFFFF]/15 pb-6">
        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
          {t('faq.title')}
        </h1>
      </div>

      {/* Category Switcher Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-[#FFFFFF]/15 pb-2 font-mono text-xs uppercase"
        role="tablist"
        aria-label={t('faq.title')}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => handleSelectCategory('all')}
          className={`px-3 sm:px-4 py-2 border-b-2 transition-all font-bold tracking-wider whitespace-nowrap shrink-0 ${
            activeCategory === 'all'
              ? 'border-white text-white bg-white/5'
              : 'border-transparent text-[#E0E0E0]/60 hover:text-white'
          }`}
        >
          {FAQ_ALL_LABEL[activeLang]} ({totalCount})
        </button>

        {FAQ_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          const activeClass =
            category.accent === '#00DF59'
              ? 'border-[#00DF59] text-[#00DF59] bg-[#00DF59]/5'
              : 'border-[#FFE600] text-[#FFE600] bg-[#FFE600]/5';
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(category.id)}
              className={`px-3 sm:px-4 py-2 border-b-2 transition-all font-bold tracking-wider whitespace-nowrap shrink-0 ${
                isSelected
                  ? activeClass
                  : 'border-transparent text-[#E0E0E0]/60 hover:text-white'
              }`}
            >
              {category.label[activeLang]}
            </button>
          );
        })}
      </div>

      {/* Categorized Accordion Lists with simple hairline dividers */}
      <div className="space-y-12">
        {visibleCategories.map((category) => (
          <section key={category.id} className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                className={`font-mono text-xs sm:text-sm font-bold uppercase tracking-widest ${
                  category.accent === '#00DF59' ? 'text-[#00DF59]' : 'text-[#FFE600]'
                }`}
              >
                {category.label[activeLang]}
              </h2>
              <span className="font-mono text-[11px] text-[#E0E0E0]/45 tabular-nums">
                {String(category.items.length).padStart(2, '0')}
              </span>
            </div>

            <div className="border-t border-[#FFFFFF]/15">
              {category.items.map((item) => {
                const isOpen = openNumber === item.number;
                return (
                  <div
                    key={item.number}
                    className="border-b border-[#FFFFFF]/15 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.number)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00DF59]"
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs text-[#E0E0E0]/40 tabular-nums shrink-0">
                          {String(item.number).padStart(2, '0')}
                        </span>
                        <span className="font-sans font-bold text-base sm:text-lg text-white leading-snug">
                          {item.q[activeLang]}
                        </span>
                      </span>
                      <div className="shrink-0 mt-0.5 text-[#E0E0E0]/70">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pt-1 pl-7 sm:pl-8 font-mono text-xs sm:text-sm text-[#E0E0E0]/85 leading-relaxed">
                            <FaqAnswer content={item.a[activeLang]} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Contact */}
      <div className="pt-6 font-mono text-xs text-[#E0E0E0]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#FFFFFF]/10">
        <span>{t('faq.contact_direct')}</span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://instagram.com/dscplsbnd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FFE600] hover:underline"
          >
            @dscplsbnd
          </a>
          <a
            href="mailto:discipulosabanda@gmail.com"
            className="text-[#00DF59] hover:underline"
          >
            discipulosabanda@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
