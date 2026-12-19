import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, Maximize2, Printer, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type ReleaseLang = 'pt' | 'en';

interface PressPhoto {
  id: string;
  fig: string;
  titlePt: string;
  titleEn: string;
  captionPt: string;
  captionEn: string;
  credit: string;
  specs: string;
  src: string;
  fallbackSrc?: string;
  filename: string;
  aspectClass: string;
  objectPositionClass?: string;
  isLogo?: boolean;
  category: 'photo' | 'cover' | 'logo';
}

const PRESS_ASSETS: PressPhoto[] = [
  {
    id: 'duo-liberdade',
    fig: 'Fig. 01',
    titlePt: 'Henriz e Gebriel — O Encontro',
    titleEn: 'Henriz & Gebriel — The Meeting',
    captionPt: 'Primeiro encontro presencial da dupla no bairro da Liberdade, São Paulo, em 23 de março de 2026.',
    captionEn: 'The duo’s first in-person meeting in the Liberdade neighborhood, São Paulo, on March 23, 2026.',
    credit: 'Arquivo DSCPLS',
    specs: 'JPEG · Horizontal · Imprensa',
    src: 'https://i.imgur.com/6if7kHL.jpeg',
    fallbackSrc: '/henriz.jpg',
    filename: 'dscpls-henriz-gebriel-liberdade-2026.jpg',
    aspectClass: 'aspect-[4/3]',
    category: 'photo',
  },
  {
    id: 'henriz-portrait',
    fig: 'Fig. 02',
    titlePt: 'Henriz — Retrato Oficial',
    titleEn: 'Henriz — Official Portrait',
    captionPt: 'Vocalista, fundador, letrista e diretor criativo. Natural de Campo Grande, MS.',
    captionEn: 'Vocalist, founder, lyricist, and creative director. From Campo Grande, MS.',
    credit: 'Arquivo DSCPLS',
    specs: '1080 × 1439 px · JPEG · 330 KB',
    src: '/henriz.jpg',
    fallbackSrc: 'https://i.imgur.com/7szM0kT.jpeg',
    filename: 'dscpls-henriz-retrato-oficial.jpg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[center_65%]',
    category: 'photo',
  },
  {
    id: 'gebriel-portrait',
    fig: 'Fig. 03',
    titlePt: 'Gebriel — Retrato Oficial',
    titleEn: 'Gebriel — Official Portrait',
    captionPt: 'Vocalista, letrista e responsável financeiro. Estudante de Direito (USP), natural de Suzano, SP.',
    captionEn: 'Vocalist, lyricist, and band finances. Law student (USP), from Suzano, SP.',
    credit: 'Arquivo DSCPLS',
    specs: '1080 × 1080 px · WebP · 90 KB',
    src: '/gebriel.webp',
    fallbackSrc: 'https://i.imgur.com/BHaiolL.png',
    filename: 'dscpls-gebriel-retrato-oficial.webp',
    aspectClass: 'aspect-square',
    objectPositionClass: 'object-[center_25%]',
    category: 'photo',
  },
  {
    id: 'logo-dscpls',
    fig: 'Fig. 04',
    titlePt: 'Logo Oficial — DSCPLS',
    titleEn: 'Official Logo — DSCPLS',
    captionPt: 'Marca oficial em fundo transparente para cartazes, matérias e créditos de festival.',
    captionEn: 'Official transparent logo for posters, articles, and festival billing.',
    credit: 'LSU / DSCPLS',
    specs: 'PNG · Fundo transparente',
    src: 'https://i.imgur.com/P2TTE1s.png',
    filename: 'dscpls-logo-oficial.png',
    aspectClass: 'aspect-[4/3]',
    isLogo: true,
    category: 'logo',
  },
  {
    id: 'cover-lixo-brasileiro',
    fig: 'Fig. 05',
    titlePt: 'LIXO BRASILEIRO',
    titleEn: 'LIXO BRASILEIRO',
    captionPt: 'Capa oficial do terceiro álbum (18 faixas, 20 de dezembro de 2026). Produção de Henriz, exceto 4 faixas produzidas por Bru Sant, com apoio de Gebriel em algumas faixas.',
    captionEn: 'Official cover art for the third album (18 tracks, December 20, 2026). Produced by Henriz, except for 4 tracks produced by Bru Sant, with assistance from Gebriel on some tracks.',
    credit: 'Arte Oficial DSCPLS',
    specs: 'JPEG · 1:1',
    src: 'https://i.ibb.co/N6qssnKj/capa-nova-lb.jpg',
    filename: 'dscpls-capa-lixo-brasileiro-2026.jpg',
    aspectClass: 'aspect-square',
    category: 'cover',
  },
  {
    id: 'cover-santinho',
    fig: 'Fig. 06',
    titlePt: 'SANTINHO / carta pra alguém do passado',
    titleEn: 'SANTINHO / carta pra alguém do passado',
    captionPt: 'Capa oficial do single lançado em 15 de julho de 2026.',
    captionEn: 'Official cover art for the single released on July 15, 2026.',
    credit: 'Arte Oficial DSCPLS',
    specs: '1000 × 1000 px · PNG · 937 KB',
    src: '/santinho.png',
    fallbackSrc: 'https://images.genius.com/e96155e60bf3aee39d248c77ca496b94.1000x1000x1.png',
    filename: 'dscpls-capa-santinho-2026.png',
    aspectClass: 'aspect-square',
    category: 'cover',
  },
  {
    id: 'cover-brigas-futeis',
    fig: 'Fig. 07',
    titlePt: 'BRIGAS FÚTEIS',
    titleEn: 'BRIGAS FÚTEIS',
    captionPt: 'Capa oficial do single lançado em 16 de abril de 2026 (criado em fevereiro).',
    captionEn: 'Official cover art for the single released on April 16, 2026 (created in February).',
    credit: 'Arte Oficial DSCPLS',
    specs: 'JPEG · 1:1',
    src: 'https://i.imgur.com/lZHQbP4.jpeg',
    filename: 'dscpls-capa-brigas-futeis-2026.jpg',
    aspectClass: 'aspect-square',
    category: 'cover',
  },
  {
    id: 'cover-rdpdng',
    fig: 'Fig. 08',
    titlePt: 'Receita de Preparo da Nova Geração',
    titleEn: 'Receita de Preparo da Nova Geração',
    captionPt: 'Capa oficial do segundo álbum de estúdio (15 faixas, janeiro de 2026).',
    captionEn: 'Official cover art for the second studio album (15 tracks, January 2026).',
    credit: 'Arte Oficial DSCPLS',
    specs: 'PNG · 1:1',
    src: 'https://i.imgur.com/ScuuOEo.png',
    filename: 'dscpls-capa-rdpdng-2026.png',
    aspectClass: 'aspect-square',
    category: 'cover',
  },
  {
    id: 'cover-fases',
    fig: 'Fig. 09',
    titlePt: 'Fases',
    titleEn: 'Fases',
    captionPt: 'Capa oficial do álbum-conceito de estreia (8 faixas, agosto de 2025).',
    captionEn: 'Official cover art for the debut concept album (8 tracks, August 2025).',
    credit: 'Arte Oficial DSCPLS',
    specs: 'PNG · 1:1',
    src: 'https://i.imgur.com/WQuw23g.png',
    filename: 'dscpls-capa-fases-2025.png',
    aspectClass: 'aspect-square',
    category: 'cover',
  },
];

const SELECTED_DISCOGRAPHY = [
  {
    date: '20 Dez 2026',
    title: 'LIXO BRASILEIRO',
    formatPt: 'Álbum · 18 faixas',
    formatEn: 'Album · 18 tracks',
    link: 'https://unitedmasters.com/m/lixo-brasileiro',
  },
  {
    date: '15 Jul 2026',
    title: 'SANTINHO / carta pra alguém do passado',
    formatPt: 'Single · 1 faixa',
    formatEn: 'Single · 1 track',
    link: 'https://open.spotify.com/intl-pt/album/3B8IoTNh5fDSwRqj48BXbU?si=fPTPcYqFRAC5j_Pie0rcKw',
  },
  {
    date: '16 Abr 2026',
    title: 'BRIGAS FÚTEIS',
    formatPt: 'Single · 1 faixa',
    formatEn: 'Single · 1 track',
    link: 'https://open.spotify.com/intl-pt/album/7lh4Vx29QbXMNAfUEu2E5y?si=vs4YVpTSRWiPkkL4459I2Q',
  },
  {
    date: 'Jan 2026',
    title: 'Receita de Preparo da Nova Geração',
    formatPt: 'Álbum · 15 faixas',
    formatEn: 'Album · 15 tracks',
    link: 'https://open.spotify.com/intl-pt/album/5bAVtGW4hYrVpQ9ALYhPza?si=779N4WK_R7uvCk4Jd49-cQ',
  },
  {
    date: 'Ago 2025',
    title: 'Fases',
    formatPt: 'Álbum · 8 faixas',
    formatEn: 'Album · 8 tracks',
    link: 'https://open.spotify.com/intl-pt/album/45gyNaXtCRSIucznnFi2wp?si=4lqhVrY3QW-flVMQEERPxg',
  },
  {
    date: 'Mai 2025',
    title: 'BRILHO',
    formatPt: 'Single de estreia · 1 faixa',
    formatEn: 'Debut single · 1 track',
    link: 'https://open.spotify.com/intl-pt/album/3qTFuIfhBZLIEO94QzDj98?si=EiwDfLCgSlKpMD9eXbjUvA',
  },
];

const PRESS_RELEASE = {
  pt: {
    dateline: 'São Paulo / Campo Grande · Dezembro de 2026 · Para divulgação imediata',
    headline: 'Entre a tela do computador e a Liberdade: DISCÍPULOS transforma uma amizade de sete anos em crônica de hip-hop alternativo',
    deck: 'Nascido entre Campo Grande (MS) e Suzano (SP), o duo formado por Henriz e Gebriel chega ao fim de 2026 com dois álbuns lançados, uma rádio própria no ar e a estreia de “LIXO BRASILEIRO” marcada para 20 de dezembro.',
    shortBioTitle: 'Bio curta (para matérias, line-ups e playlists)',
    shortBio:
      'DISCÍPULOS (DSCPLS) é um duo brasileiro de hip-hop alternativo formado por Henriz (16, Campo Grande, MS) e Gebriel (19, Suzano, SP). Fundado em abril de 2025 após sete anos de amizade online, o grupo une escrita confessional, estética DIY e narrativa em torno da fictícia Rádio Lixo Brasileiro. Com dois álbuns lançados — Fases (2025) e Receita de Preparo da Nova Geração (2026) —, a dupla prepara o lançamento de “LIXO BRASILEIRO” para 20 de dezembro de 2026.',
    paragraphs: [
      'A maioria das bandas brasileiras começa em uma garagem. A DISCÍPULOS começou em 2018, em uma comunidade do Amino dedicada a YouTubers de animação, unindo dois adolescentes separados por quase mil quilômetros: Henriz, em Campo Grande (MS), e Gebriel, em Suzano (SP). Quando decidiram transformar a parceria em música, em 29 de abril de 2025, a química já tinha sete anos de estrada.',
      'A estreia pública veio em maio de 2025 com o single “BRILHO”, resquício de um projeto engavetado chamado RUÍDO. Em vez de insistir no formato antigo, a dupla reorganizou suas ideias no álbum-conceito Fases (agosto de 2025), uma narrativa de 8 faixas que acompanha a ascensão e o desgaste de um relacionamento por meio do personagem Ícaro. O que começou como estudo confessional virou método.',
      'Menos de cinco meses depois, em janeiro de 2026, saiu Receita de Preparo da Nova Geração (RDPDNG), disco de 15 faixas que alargou o campo de visão da dupla para a ansiedade geracional, identidade e o peso de amadurecer em um país em constante ruído. Sem depender de grandes estruturas, Henriz (direção criativa, letras e redes) e Gebriel (letras, edição, finanças e graduação em Direito na USP) construíram um universo próprio em volta da música — com estética de TV antiga, jogos no navegador e a Rádio Lixo Brasileiro, onde ouvintes gravam recados de voz candidatos aos interlúdios.',
      'Em 23 de março de 2026, os dois finalmente se encontraram pela primeira vez em pessoa, no bairro da Liberdade, em São Paulo, durante a passagem de Henriz pela cidade para o Lollapalooza. O encontro selou a fase física de um projeto que continuou ganhando fôlego ao longo do ano com os singles “BRIGAS FÚTEIS” — produzido em fevereiro, lançado em 16 de abril e acompanhado de videoclipe ambientado dentro do servidor da rádio — e “SANTINHO / carta pra alguém do passado”, lançado em 15 de julho.',
      'Agora, no encerramento de 2026, a dupla prepara o próximo capítulo: “LIXO BRASILEIRO”, álbum de 18 faixas previsto para 20 de dezembro. Quase todo o disco foi produzido pelo próprio Henriz — com exceção de 4 faixas assinadas por Bru Sant —, contando ainda com a colaboração de Gebriel na produção de algumas músicas. Herdando de BROCKHAMPTON e Tyler, the Creator o apetite por obra completa — e não apenas por faixas isoladas —, a DISCÍPULOS reafirma que a cena alternativa independente no Brasil também nasce longe do eixo óbvio, direto do quarto, com conceito, humor seco e entrega total.',
    ],
    pullQuote:
      '“O que começou como uma amizade de 2018 num fórum de animação virou uma das apostas mais conceituais do hip-hop alternativo feito à distância no Brasil.”',
    pullQuoteSource: 'Nota de imprensa · Arquivo LSU / DISCÍPULOS, 2026',
  },
  en: {
    dateline: 'São Paulo / Campo Grande · December 2026 · For immediate release',
    headline: 'From bedroom screens to Liberdade: DISCÍPULOS turns a seven-year friendship into a Brazilian alt hip-hop chronicle',
    deck: 'Split between Campo Grande (MS) and Suzano (SP), the duo of Henriz and Gebriel closes 2026 with two full-length records, an online pirate-style radio station, and “LIXO BRASILEIRO” arriving December 20.',
    shortBioTitle: 'Short bio (for articles, festival bills, and playlists)',
    shortBio:
      'DISCÍPULOS (DSCPLS) is a Brazilian alternative hip-hop duo formed by Henriz (16, Campo Grande, MS) and Gebriel (19, Suzano, SP). Founded in April 2025 after seven years of online friendship, the pair blends confessional songwriting, DIY world-building, and a self-hosted broadcast universe called Rádio Lixo Brasileiro. Following two albums — Fases (2025) and Receita de Preparo da Nova Geração (2026) — their next release, “LIXO BRASILEIRO”, drops December 20, 2026.',
    paragraphs: [
      'Most bands begin in a garage. DISCÍPULOS began in 2018 inside an Amino community for animation YouTubers, linking two teenagers nearly a thousand kilometers apart: Henriz in Campo Grande, Mato Grosso do Sul, and Gebriel in Suzano, São Paulo. By the time Henriz launched the group on April 29, 2025, their creative shorthand already carried seven years of history.',
      'Their first public single, “BRILHO”, landed in May 2025 as a survivor from an abandoned debut titled RUÍDO. Rather than forcing that early blueprint, the duo rebuilt from the ground up into Fases (August 2025), an 8-track concept album following the emotional arc of a relationship through its protagonist, Ícaro. Confessional writing quickly became architectural storytelling.',
      'Five months later, in January 2026, they released Receita de Preparo da Nova Geração (RDPDNG), a 15-track record widening their lens to generational anxiety, identity, and growing up amid constant cultural static. Working entirely independently, Henriz (creative direction, lyrics, and socials) and Gebriel (lyrics, editing, finances, and Law studies at the University of São Paulo) turned their website into a playground of CRT broadcasts, mini-games, and Rádio Lixo Brasileiro — where listeners call in voicemails considered for album interludes.',
      'On March 23, 2026, the pair met face to face for the very first time in São Paulo’s Liberdade district while Henriz was in town for Lollapalooza. The milestone carried straight into a busy run of singles: “BRIGAS FÚTEIS” — created in February, released April 16, and paired with a sitcom-styled music video set inside the radio server — and “SANTINHO / carta pra alguém do passado”, released on July 15.',
      'Closing out the year, DISCÍPULOS prepares “LIXO BRASILEIRO”, an 18-track album arriving December 20. Nearly the entire record was produced by Henriz — save for 4 tracks produced by Bru Sant — with Gebriel also lending a hand on production across select songs. Drawing from BROCKHAMPTON and Tyler, the Creator’s devotion to fully realized eras rather than disposable singles, the duo proves Brazil’s next wave of alternative hip-hop doesn’t need a major studio or the same zip code — just concept, honesty, and two mics across the internet.',
    ],
    pullQuote:
      '“What began in 2018 on an animation forum grew into one of Brazil’s most tightly conceived long-distance alternative hip-hop projects.”',
    pullQuoteSource: 'Press note · LSU / DISCÍPULOS Archive, 2026',
  },
};

function PressAssetCard({
  asset,
  releaseLang,
  onOpenLightbox,
  onDownload,
  downloadingId,
}: {
  key?: string | number;
  asset: PressPhoto;
  releaseLang: ReleaseLang;
  onOpenLightbox: (asset: PressPhoto) => void;
  onDownload: (asset: PressPhoto) => void;
  downloadingId: string | null;
}) {
  const [imgSrc, setImgSrc] = useState(asset.src);
  const [hasError, setHasError] = useState(false);

  const title = releaseLang === 'pt' ? asset.titlePt : asset.titleEn;
  const caption = releaseLang === 'pt' ? asset.captionPt : asset.captionEn;

  return (
    <article className="flex flex-col border border-[#FFFFFF]/15 bg-[#111111] transition-colors hover:border-[#FFFFFF]/35">
      <button
        type="button"
        onClick={() => onOpenLightbox(asset)}
        className={`relative w-full ${asset.aspectClass} overflow-hidden bg-[#080706] border-b border-[#FFFFFF]/15 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00DF59]`}
        aria-label={`${releaseLang === 'pt' ? 'Ampliar imagem' : 'Enlarge image'}: ${title}`}
      >
        {!hasError ? (
          <img
            src={imgSrc}
            alt={title}
            referrerPolicy="no-referrer"
            onError={() => {
              if (asset.fallbackSrc && imgSrc !== asset.fallbackSrc) {
                setImgSrc(asset.fallbackSrc);
              } else {
                setHasError(true);
              }
            }}
            className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
              asset.isLogo
                ? 'object-contain p-8'
                : `object-cover ${asset.objectPositionClass || 'object-center'}`
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0c0b0a]">
            <span className="font-mono text-xs text-[#E0E0E0]/60 uppercase tracking-widest mb-2">
              {asset.fig}
            </span>
            <span className="font-title font-bold text-sm text-white">{title}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
            <Maximize2 size={13} />
            {releaseLang === 'pt' ? 'Ver maior' : 'Expand'}
          </span>
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#E0E0E0]/60 tabular-nums">
            <span>{asset.fig}</span>
            <span aria-hidden="true">·</span>
            <span>{asset.specs}</span>
          </div>
          <h3 className="font-title font-bold text-base text-white leading-snug">
            {title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#E0E0E0]/75 leading-relaxed">
            {caption}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#FFFFFF]/10">
          <span className="font-mono text-[11px] text-[#E0E0E0]/55 truncate">
            {asset.credit}
          </span>
          <button
            type="button"
            onClick={() => onDownload(asset)}
            disabled={downloadingId === asset.id}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00DF59] hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00DF59] disabled:opacity-50"
          >
            <Download size={13} />
            <span>
              {downloadingId === asset.id
                ? releaseLang === 'pt'
                  ? 'Baixando'
                  : 'Saving'
                : releaseLang === 'pt'
                  ? 'Baixar'
                  : 'Download'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PressKit() {
  const { lang } = useLanguage();
  const [releaseLang, setReleaseLang] = useState<ReleaseLang>(lang === 'en' ? 'en' : 'pt');
  const [assetFilter, setAssetFilter] = useState<'all' | 'photo' | 'cover' | 'logo'>('all');
  const [lightboxAsset, setLightboxAsset] = useState<PressPhoto | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    if (lang === 'en') setReleaseLang('en');
    else setReleaseLang('pt');
  }, [lang]);

  useEffect(() => {
    if (!lightboxAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxAsset]);

  const release = PRESS_RELEASE[releaseLang];

  const filteredAssets = PRESS_ASSETS.filter(
    (item) => assetFilter === 'all' || item.category === assetFilter
  );

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
  };

  const handleCopyFullRelease = () => {
    const fullText = [
      release.dateline,
      '',
      release.headline,
      release.deck,
      '',
      ...release.paragraphs,
      '',
      release.pullQuote,
      release.pullQuoteSource,
      '',
      `${releaseLang === 'pt' ? 'Contato para imprensa' : 'Press contact'}: discipulosabanda@gmail.com | Instagram: @dscplsbnd`,
    ].join('\n\n');
    copyText(fullText, 'release');
  };

  const handleDownloadAsset = async (asset: PressPhoto) => {
    setDownloadingId(asset.id);
    try {
      const response = await fetch(asset.src, { mode: 'cors' });
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = asset.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Fallback for hosts blocking CORS blob reads
      const link = document.createElement('a');
      link.href = asset.src;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.download = asset.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingId(null);
    }
  };

  const factItems = [
    {
      label: releaseLang === 'pt' ? 'Nome oficial' : 'Official name',
      value: 'DISCÍPULOS (DSCPLS)',
    },
    {
      label: releaseLang === 'pt' ? 'Origem' : 'Origin',
      value: 'Campo Grande (MS) · Suzano (SP)',
    },
    {
      label: releaseLang === 'pt' ? 'Formação' : 'Founded',
      value: releaseLang === 'pt' ? '29 de abril de 2025' : 'April 29, 2025',
    },
    {
      label: releaseLang === 'pt' ? 'Integrantes' : 'Members',
      value:
        releaseLang === 'pt'
          ? 'Henriz (16) · Gebriel (19)'
          : 'Henriz (16) · Gebriel (19)',
    },
    {
      label: releaseLang === 'pt' ? 'Gênero' : 'Genre',
      value:
        releaseLang === 'pt'
          ? 'Hip-hop alternativo · Boyband'
          : 'Alternative hip-hop · Boyband',
    },
    {
      label: releaseLang === 'pt' ? 'Próximo lançamento' : 'Upcoming release',
      value:
        releaseLang === 'pt'
          ? 'LIXO BRASILEIRO (18 faixas · 20/12/2026)'
          : 'LIXO BRASILEIRO (18 tracks · Dec 20, 2026)',
    },
    {
      label: releaseLang === 'pt' ? 'Catálogo' : 'Catalog',
      value:
        releaseLang === 'pt'
          ? '3 álbuns · 7 singles'
          : '3 albums · 7 singles',
    },
    {
      label: releaseLang === 'pt' ? 'Selo / Coletivo' : 'Imprint / Collective',
      value: 'LSU',
    },
  ];

  const isPt = releaseLang === 'pt';

  return (
    <div className="w-full pb-24 space-y-16 print:space-y-10">
      {/* Masthead / Editorial Header */}
      <header className="border-b border-[#FFFFFF]/15 pb-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#E0E0E0]/65 tracking-wider">
            {isPt ? 'Dossiê de imprensa · Edição dezembro 2026' : 'Electronic press kit · December 2026 edition'}
          </p>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            {/* Bilingual Switcher */}
            <div
              className="flex items-center p-0.5 bg-[#111111] border border-[#FFFFFF]/15 font-mono text-xs"
              role="group"
              aria-label={isPt ? 'Idioma do press release' : 'Press release language'}
            >
              <button
                type="button"
                onClick={() => setReleaseLang('pt')}
                className={`px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  releaseLang === 'pt'
                    ? 'bg-[#FFE600] text-black font-bold'
                    : 'text-[#E0E0E0]/70 hover:text-white'
                }`}
              >
                Português
              </button>
              <button
                type="button"
                onClick={() => setReleaseLang('en')}
                className={`px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  releaseLang === 'en'
                    ? 'bg-[#FFE600] text-black font-bold'
                    : 'text-[#E0E0E0]/70 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#FFFFFF]/20 text-xs font-mono text-[#E0E0E0] hover:border-white hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Printer size={14} />
              <span>{isPt ? 'Imprimir / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[1.02] [text-wrap:balance]">
              {isPt ? 'Press Kit & Imprensa' : 'Press Kit & Media'}
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#E0E0E0]/80 leading-relaxed max-w-2xl">
              {isPt
                ? 'Release oficial bilíngue, ficha técnica, discografia selecionada e fotos em alta resolução prontas para publicação.'
                : 'Bilingual official press release, fact sheet, selected discography, and publication-ready high-resolution photography.'}
            </p>
          </div>

          <a
            href="mailto:discipulosabanda@gmail.com"
            className="inline-flex items-center justify-center gap-2 bg-[#00DF59] hover:bg-[#FFE600] text-black font-mono font-bold text-xs uppercase px-5 py-3 tracking-wider transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 print:hidden"
          >
            <span>{isPt ? 'Contato de imprensa' : 'Press inquiries'}</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Press Release + Fact Sheet Asymmetric Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Editorial Press Release (8 cols) */}
        <article className="lg:col-span-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-4">
            <span className="font-mono text-xs text-[#00DF59] tracking-wide">
              {release.dateline}
            </span>

            <button
              type="button"
              onClick={handleCopyFullRelease}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E0E0E0] hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 print:hidden"
            >
              {copiedKey === 'release' ? (
                <>
                  <Check size={14} className="text-[#00DF59]" />
                  <span className="text-[#00DF59]">{isPt ? 'Release copiado' : 'Release copied'}</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>{isPt ? 'Copiar release completo' : 'Copy full release'}</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-4xl font-bold text-white leading-[1.15] tracking-tight max-w-2xl [text-wrap:balance]">
              {release.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#E0E0E0]/85 leading-relaxed max-w-prose">
              {release.deck}
            </p>
          </div>

          {/* Short Bio Box (clean all-around hairline border) */}
          <div className="p-6 bg-[#111111] border border-[#FFFFFF]/15 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs text-[#FFE600] uppercase tracking-wider font-bold">
                {release.shortBioTitle}
              </h3>
              <button
                type="button"
                onClick={() => copyText(release.shortBio, 'shortbio')}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E0E0E0]/75 hover:text-white transition-colors whitespace-nowrap shrink-0 print:hidden"
              >
                {copiedKey === 'shortbio' ? (
                  <>
                    <Check size={13} className="text-[#00DF59]" />
                    <span className="text-[#00DF59]">{isPt ? 'Copiado' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>{isPt ? 'Copiar' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#E0E0E0]/90 leading-relaxed max-w-prose">
              {release.shortBio}
            </p>
          </div>

          {/* Long-form Journalistic Body */}
          <div className="space-y-5 text-[15px] sm:text-base text-[#E0E0E0]/85 leading-[1.8] max-w-prose">
            {release.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-4xl first-letter:font-title first-letter:font-black first-letter:text-[#FFE600] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Editorial Pull Quote (top & bottom hairline dividers) */}
          <blockquote className="py-6 border-y border-[#FFFFFF]/15 max-w-2xl space-y-2">
            <p className="font-title text-xl sm:text-2xl font-medium italic text-white leading-snug">
              {release.pullQuote}
            </p>
            <footer className="font-mono text-xs text-[#E0E0E0]/60">
              {release.pullQuoteSource}
            </footer>
          </blockquote>
        </article>

        {/* Right: Quick Fact Sheet Rail (4 cols) */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="border border-[#FFFFFF]/15 bg-[#111111] p-6 space-y-5">
            <h2 className="font-title text-lg font-bold uppercase tracking-tight text-white border-b border-[#FFFFFF]/15 pb-3">
              {isPt ? 'Ficha técnica' : 'Fact sheet'}
            </h2>

            <dl className="divide-y divide-[#FFFFFF]/10">
              {factItems.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#E0E0E0]/55">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-sm text-white font-medium tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border border-[#FFFFFF]/15 bg-[#111111] p-6 space-y-4">
            <h2 className="font-title text-lg font-bold uppercase tracking-tight text-white border-b border-[#FFFFFF]/15 pb-3">
              {isPt ? 'Canais oficiais' : 'Official channels'}
            </h2>
            <ul className="divide-y divide-[#FFFFFF]/10 font-mono text-xs">
              <li className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#E0E0E0]/60">Instagram</span>
                <a
                  href="https://instagram.com/dscplsbnd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#00DF59] transition-colors whitespace-nowrap"
                >
                  @dscplsbnd ↗
                </a>
              </li>
              <li className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#E0E0E0]/60">{isPt ? 'Rádio' : 'Radio'}</span>
                <a
                  href="https://instagram.com/radiolixobrasileiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#FFE600] transition-colors whitespace-nowrap"
                >
                  @radiolixobrasileiro ↗
                </a>
              </li>
              <li className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#E0E0E0]/60">YouTube</span>
                <a
                  href="https://youtube.com/@ABandaDISCIPULOS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#00DF59] transition-colors whitespace-nowrap"
                >
                  DISCÍPULOS ↗
                </a>
              </li>
              <li className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#E0E0E0]/60">TikTok</span>
                <a
                  href="https://tiktok.com/@discipulosabanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#FFE600] transition-colors whitespace-nowrap"
                >
                  @discipulosabanda ↗
                </a>
              </li>
              <li className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#E0E0E0]/60">Site</span>
                <span className="text-white">dscpls.com.br</span>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      {/* High-Resolution Official Photos & Press Assets */}
      <section className="space-y-8 pt-12 border-t border-[#FFFFFF]/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              {isPt ? 'Fotos oficiais & arquivos' : 'Official photos & assets'}
            </h2>
            <p className="text-sm text-[#E0E0E0]/75 max-w-xl">
              {isPt
                ? 'Clique em qualquer imagem para ampliar ou use o botão “Baixar” para salvar em resolução original. Uso editorial liberado mediante crédito.'
                : 'Click any image to inspect full screen or use “Download” for original resolution. Cleared for editorial use with credit.'}
            </p>
          </div>

          <div className="flex items-center p-0.5 bg-[#111111] border border-[#FFFFFF]/15 font-mono text-xs self-start sm:self-auto print:hidden">
            {(
              [
                { id: 'all', label: isPt ? 'Todos' : 'All' },
                { id: 'photo', label: isPt ? 'Fotos' : 'Photos' },
                { id: 'cover', label: isPt ? 'Capas' : 'Covers' },
                { id: 'logo', label: 'Logo' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAssetFilter(tab.id)}
                className={`px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  assetFilter === tab.id
                    ? 'bg-white text-black font-bold'
                    : 'text-[#E0E0E0]/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {filteredAssets.map((asset) => (
            <PressAssetCard
              key={asset.id}
              asset={asset}
              releaseLang={releaseLang}
              onOpenLightbox={setLightboxAsset}
              onDownload={handleDownloadAsset}
              downloadingId={downloadingId}
            />
          ))}
        </div>
      </section>

      {/* Selected Discography Timeline */}
      <section className="space-y-6 pt-12 border-t border-[#FFFFFF]/15">
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
          {isPt ? 'Discografia selecionada' : 'Selected discography'}
        </h2>

        <div className="border-t border-[#FFFFFF]/15 divide-y divide-[#FFFFFF]/15">
          {SELECTED_DISCOGRAPHY.map((item) => (
            <div
              key={item.title}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="font-mono text-xs text-[#E0E0E0]/60 tabular-nums sm:w-28 shrink-0">
                  {item.date}
                </span>
                <span className="font-title font-bold text-base sm:text-lg text-white">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5">
                <span className="font-mono text-xs text-[#E0E0E0]/65">
                  {isPt ? item.formatPt : item.formatEn}
                </span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-wider text-[#00DF59] hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0"
                >
                  {item.title === 'LIXO BRASILEIRO'
                    ? 'Pre-save ↗'
                    : isPt
                      ? 'Ouvir ↗'
                      : 'Listen ↗'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Press Contact Bar */}
      <section className="border border-[#FFFFFF]/15 bg-[#111111] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
            {isPt ? 'Entrevistas, pautas e festivais' : 'Interviews, features, and booking'}
          </h2>
          <p className="text-sm text-[#E0E0E0]/75">
            {isPt
              ? 'Envie pedidos de entrevista, matérias, arquivos em outros formatos ou convites para shows.'
              : 'Reach out for interview requests, editorial features, alternate file formats, or show bookings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 print:hidden">
          <button
            type="button"
            onClick={() => copyText('discipulosabanda@gmail.com', 'email')}
            className="inline-flex items-center gap-2 border border-[#FFFFFF]/25 hover:border-white text-white font-mono text-xs px-4 py-3 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedKey === 'email' ? (
              <>
                <Check size={14} className="text-[#00DF59]" />
                <span className="text-[#00DF59]">{isPt ? 'E-mail copiado' : 'Email copied'}</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>discipulosabanda@gmail.com</span>
              </>
            )}
          </button>

          <a
            href="mailto:discipulosabanda@gmail.com"
            className="inline-flex items-center gap-2 bg-[#FFE600] hover:bg-[#00DF59] text-black font-mono font-bold text-xs uppercase px-5 py-3 tracking-wider transition-colors whitespace-nowrap shrink-0"
          >
            <span>{isPt ? 'Enviar e-mail' : 'Send email'}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[1000] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 print:hidden"
            onClick={() => setLightboxAsset(null)}
            role="dialog"
            aria-modal="true"
            aria-label={isPt ? lightboxAsset.titlePt : lightboxAsset.titleEn}
          >
            <div
              className="relative max-w-4xl w-full bg-[#111111] border border-[#FFFFFF]/20 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#FFFFFF]/15">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-[#E0E0E0]/60 tabular-nums">
                    {lightboxAsset.fig} · {lightboxAsset.specs}
                  </div>
                  <div className="font-title font-bold text-base text-white truncate">
                    {isPt ? lightboxAsset.titlePt : lightboxAsset.titleEn}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleDownloadAsset(lightboxAsset)}
                    className="inline-flex items-center gap-1.5 bg-[#00DF59] hover:bg-[#FFE600] text-black font-mono font-bold text-xs uppercase px-3.5 py-2 transition-colors whitespace-nowrap"
                  >
                    <Download size={14} />
                    <span>{isPt ? 'Baixar' : 'Download'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxAsset(null)}
                    aria-label={isPt ? 'Fechar visualização' : 'Close preview'}
                    className="p-2 border border-[#FFFFFF]/20 text-[#E0E0E0] hover:text-white hover:border-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="bg-[#080706] flex items-center justify-center p-4 max-h-[72vh] overflow-hidden">
                <img
                  src={lightboxAsset.src}
                  alt={isPt ? lightboxAsset.titlePt : lightboxAsset.titleEn}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (lightboxAsset.fallbackSrc && img.src !== lightboxAsset.fallbackSrc) {
                      img.src = lightboxAsset.fallbackSrc;
                    }
                  }}
                  className="max-h-[66vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="px-5 py-3 border-t border-[#FFFFFF]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E0E0E0]/75">
                <span>{isPt ? lightboxAsset.captionPt : lightboxAsset.captionEn}</span>
                <span className="font-mono text-[11px] text-[#E0E0E0]/55">{lightboxAsset.credit}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
