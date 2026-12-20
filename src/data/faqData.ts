export type FaqCategoryId =
  | 'sobre'
  | 'musicas'
  | 'direitos'
  | 'contato'
  | 'comunidade';

export type FaqLang = 'pt' | 'en' | 'es';

export type FaqToken =
  | { type: 'text'; value: string }
  | { type: 'link'; label: string; to: string; external?: boolean }
  | { type: 'bold'; value: string };

export interface FaqBullet {
  label: string;
  text: string;
}

export interface FaqAnswerContent {
  paragraphs: FaqToken[][];
  bullets?: FaqBullet[];
}

export interface FaqItemData {
  number: number;
  q: Record<FaqLang, string>;
  a: Record<FaqLang, FaqAnswerContent>;
}

export interface FaqCategoryData {
  id: FaqCategoryId;
  accent: '#00DF59' | '#FFE600';
  label: Record<FaqLang, string>;
  items: FaqItemData[];
}

const IG_URL = 'https://instagram.com/dscplsbnd';
const YT_URL = 'https://youtube.com/@ABandaDISCIPULOS';
const EMAIL_HREF = 'mailto:discipulosabanda@gmail.com';
const EMAIL_LABEL = 'discipulosabanda@gmail.com';

const t = (value: string): FaqToken => ({ type: 'text', value });
const ext = (label: string, to: string): FaqToken => ({
  type: 'link',
  label,
  to,
  external: true,
});
const internal = (label: string, to: string): FaqToken => ({
  type: 'link',
  label,
  to,
  external: false,
});

export const FAQ_ALL_LABEL: Record<FaqLang, string> = {
  pt: 'Todas',
  en: 'All',
  es: 'Todas',
};

export const FAQ_CATEGORIES: FaqCategoryData[] = [
  {
    id: 'sobre',
    accent: '#00DF59',
    label: {
      pt: 'Sobre a DSCPLS',
      en: 'About DSCPLS',
      es: 'Sobre DSCPLS',
    },
    items: [
      {
        number: 1,
        q: {
          pt: 'O que é a DSCPLS?',
          en: 'What is DSCPLS?',
          es: '¿Qué es DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Uma dupla, coletivo, boyband interestadual de hip-hop alternativo! Mas também fazemos pop rap, breakcore e uma caralhada de outras coisas. A dupla é composta por Henriz, de 16 anos, e Gebriel, de 19.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'A duo, collective, interstate alternative hip-hop boyband! We also make pop rap, breakcore, and a whole bunch of other stuff. The duo is Henriz (16) and Gebriel (19).'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Un dúo, colectivo, boyband interestatal de hip-hop alternativo! También hacemos pop rap, breakcore y un montón de otras cosas. El dúo está formado por Henriz, de 16 años, y Gebriel, de 19.'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 2,
        q: {
          pt: 'Como a DSCPLS surgiu?',
          en: 'How did DSCPLS start?',
          es: '¿Cómo surgió DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Um belo dia, eu (Henriz) decidi criar uma banda inspirada no BROCKHAMPTON, em 29 de abril de 2025. Eu já tinha produtores, mas faltava uma outra voz. Então, chamei Gebriel, meu melhor amigo virtual desde 2018. Ele é muito talentoso e aceitou!'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'One fine day, I (Henriz) decided to start a band inspired by BROCKHAMPTON, on April 29, 2025. I already had producers, but I needed another voice. So I called Gebriel, my online best friend since 2018. He is super talented and said yes!'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Un buen día, yo (Henriz) decidí crear una banda inspirada en BROCKHAMPTON, el 29 de abril de 2025. Ya tenía productores, pero me faltaba otra voz. Entonces llamé a Gebriel, mi mejor amigo virtual desde 2018. ¡Es muy talentoso y aceptó!'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 3,
        q: {
          pt: 'O que significa DSCPLS?',
          en: 'What does DSCPLS mean?',
          es: '¿Qué significa DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'DSCPLS = DISCÍPULOS. Nosso nome original era DISCÍPULOS DE BROCKHAMPTON. Usávamos o significado original da palavra, não o bíblico. Mas ter o nome de uma banda muito maior no nosso próprio nome era meio sem-vergonha, então deixamos só DISCÍPULOS... E isso resultou num monte de gente achando que somos uma banda gospel.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'DSCPLS = DISCÍPULOS (Disciples). Our original name was DISCÍPULOS DE BROCKHAMPTON. We meant the original meaning of the word, not the biblical one. Having a much bigger band’s name inside our own name felt kinda shameless, so we shortened it to just DISCÍPULOS... And now a ton of people think we’re a gospel band.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'DSCPLS = DISCÍPULOS. Nuestro nombre original era DISCÍPULOS DE BROCKHAMPTON. Usábamos el significado original de la palabra, no el bíblico. Pero tener el nombre de una banda mucho más grande en el nuestro era un poco descarado, así que lo dejamos solo en DISCÍPULOS... Y eso hizo que mucha gente piense que somos una banda gospel.'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 4,
        q: {
          pt: 'Qual é a proposta artística da DSCPLS?',
          en: 'What is DSCPLS’s artistic vision?',
          es: '¿Cuál es la propuesta artística de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Nós amamos fazer álbuns-conceito, é superdivertido! Sempre tentamos fazer algo único, contando histórias e cantando sobre aquilo que vivemos.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'We love making concept albums, it’s super fun! We always try to make something unique, telling stories and singing about what we actually live through.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Nos encanta hacer álbumes conceptuales, es superdivertido! Siempre intentamos hacer algo único, contando historias y cantando sobre lo que vivimos.'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 5,
        q: {
          pt: 'Quem são os integrantes da DSCPLS?',
          en: 'Who are the members of DSCPLS?',
          es: '¿Quiénes son los integrantes de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [],
            bullets: [
              {
                label: 'Henriz:',
                text: 'editor, produtor, letrista, designer (horrível) e cantor.',
              },
              {
                label: 'Gebriel:',
                text: 'editor, coprodutor, letrista e cantor.',
              },
            ],
          },
          en: {
            paragraphs: [],
            bullets: [
              {
                label: 'Henriz:',
                text: 'editor, producer, lyricist, (terrible) designer, and singer.',
              },
              {
                label: 'Gebriel:',
                text: 'editor, co-producer, lyricist, and singer.',
              },
            ],
          },
          es: {
            paragraphs: [],
            bullets: [
              {
                label: 'Henriz:',
                text: 'editor, productor, letrista, diseñador (horrible) y cantante.',
              },
              {
                label: 'Gebriel:',
                text: 'editor, coproductor, letrista y cantante.',
              },
            ],
          },
        },
      },
      {
        number: 6,
        q: {
          pt: 'A DSCPLS é independente?',
          en: 'Is DSCPLS independent?',
          es: '¿DSCPLS es independiente?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Somos um coletivo independente, mas também fazemos parte do LSU Coletivo, outro coletivo criado por iurybah.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'We’re an independent collective, and we’re also part of LSU Coletivo, another collective created by iurybah.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Somos un colectivo independiente, pero también formamos parte de LSU Coletivo, otro colectivo creado por iurybah.'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 7,
        q: {
          pt: 'Qual é o gênero musical da DSCPLS?',
          en: 'What genre of music does DSCPLS make?',
          es: '¿Cuál es el género musical de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Rapaz, nem a gente sabe! Generalizamos tudo como hip-hop alternativo e seguimos em frente.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Man, even we don’t know! We just lump it all together as alternative hip-hop and keep it moving.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Chico, ni nosotros lo sabemos! Generalizamos todo como hip-hop alternativo y seguimos adelante.'
                ),
              ],
            ],
          },
        },
      },
    ],
  },
  {
    id: 'musicas',
    accent: '#FFE600',
    label: {
      pt: 'Músicas e Lançamentos',
      en: 'Music & Releases',
      es: 'Música y Lanzamientos',
    },
    items: [
      {
        number: 8,
        q: {
          pt: 'Onde posso ouvir as músicas da DSCPLS?',
          en: 'Where can I listen to DSCPLS’s music?',
          es: '¿Dónde puedo escuchar la música de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [[t('Em todas as plataformas que você pensar!')]],
          },
          en: {
            paragraphs: [[t('On every platform you can think of!')]],
          },
          es: {
            paragraphs: [[t('¡En todas las plataformas que te puedas imaginar!')]],
          },
        },
      },
      {
        number: 9,
        q: {
          pt: 'Quando sai o próximo lançamento?',
          en: 'When is the next release coming out?',
          es: '¿Cuándo sale el próximo lanzamiento?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Calma, filho. LIXO BRASILEIRO acabou de sair, vai aproveitar ele, vai!'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Slow down, kid. LIXO BRASILEIRO literally just dropped, go enjoy it first!'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Tranquilo, hijo. ¡LIXO BRASILEIRO acaba de salir, ve a disfrutarlo!'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 10,
        q: {
          pt: 'Onde posso acompanhar novidades e lançamentos?',
          en: 'Where can I follow news and releases?',
          es: '¿Dónde puedo seguir las novedades y lanzamientos?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t('Nas nossas redes sociais! Você encontra todos os links na '),
                internal('página inicial do site', '/'),
                t('.'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t('On our social media! You can find all the links on the '),
                internal('site’s homepage', '/'),
                t('.'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t('¡En nuestras redes sociales! Encuentras todos los enlaces en la '),
                internal('página principal del sitio', '/'),
                t('.'),
              ],
            ],
          },
        },
      },
      {
        number: 11,
        q: {
          pt: 'Por que algumas músicas não estão disponíveis em todas as plataformas?',
          en: 'Why aren’t some songs available on all platforms?',
          es: '¿Por qué algunas canciones no están disponibles en todas las plataformas?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Algumas das nossas músicas utilizam samples de outras obras, o que pode gerar questões relacionadas a direitos autorais. Dependendo da situação, essas faixas podem ser removidas de determinadas plataformas. Quando isso acontece, procuramos disponibilizá-las no '
                ),
                ext('YouTube', YT_URL),
                t('!'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Some of our songs use samples from other works, which can cause copyright issues. Depending on the situation, those tracks may be removed from certain platforms. When that happens, we try to make them available on '
                ),
                ext('YouTube', YT_URL),
                t('!'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Algunas de nuestras canciones usan samples de otras obras, lo que puede generar problemas de derechos de autor. Dependiendo de la situación, esas pistas pueden ser retiradas de ciertas plataformas. Cuando eso pasa, intentamos dejarlas disponibles en '
                ),
                ext('YouTube', YT_URL),
                t('!'),
              ],
            ],
          },
        },
      },
    ],
  },
  {
    id: 'direitos',
    accent: '#00DF59',
    label: {
      pt: 'Direitos Autorais e Uso das Músicas',
      en: 'Copyright & Music Usage',
      es: 'Derechos de Autor y Uso',
    },
    items: [
      {
        number: 12,
        q: {
          pt: 'Posso fazer um remix, sample ou cover de uma música da DSCPLS?',
          en: 'Can I make a remix, sample, or cover of a DSCPLS song?',
          es: '¿Puedo hacer un remix, sample o cover de una canción de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Claro que sim! Adoramos ver outras pessoas criando a partir das nossas músicas. Só pedimos que deem os devidos créditos. Se a ideia for usar a música em um projeto comercial, conversem com a gente antes para acertarmos os detalhes.'
                ),
              ],
              [
                t(
                  'Lembrando que algumas faixas utilizam samples de terceiros, então pode ser necessário obter autorizações adicionais.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Of course! We love seeing other people create from our songs. We just ask that you give proper credit. If the plan is to use the song in a commercial project, talk to us first so we can work out the details.'
                ),
              ],
              [
                t(
                  'Keep in mind that some tracks use third-party samples, so additional clearance may be required.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Claro que sí! Nos encanta ver a otras personas creando a partir de nuestras canciones. Solo pedimos que den los créditos correspondientes. Si la idea es usar la música en un proyecto comercial, hablen con nosotros antes para acordar los detalles.'
                ),
              ],
              [
                t(
                  'Recordando que algunas pistas utilizan samples de terceros, por lo que podría ser necesario obtener autorizaciones adicionales.'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 13,
        q: {
          pt: 'Como funcionam os direitos autorais das músicas da DSCPLS?',
          en: 'How does copyright work for DSCPLS songs?',
          es: '¿Cómo funcionan los derechos de autor de las canciones de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Cada pessoa mantém os direitos sobre suas próprias contribuições nas músicas. Isso significa que composição, produção, gravação e outras participações continuam vinculadas aos seus respectivos criadores. Se tiver alguma dúvida sobre uma faixa específica, entre em contato com a gente!'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Each person keeps the rights to their own contributions to the songs. That means songwriting, production, recording, and other contributions remain tied to their respective creators. If you have questions about a specific track, get in touch with us!'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Cada persona mantiene los derechos sobre sus propias contribuciones en las canciones. Esto significa que composición, producción, grabación y otras participaciones siguen vinculadas a sus respectivos creadores. Si tienes dudas sobre una pista específica, ¡contáctanos!'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 14,
        q: {
          pt: 'Posso usar músicas da DSCPLS em vídeos, streams ou outros conteúdos?',
          en: 'Can I use DSCPLS songs in videos, streams, or other content?',
          es: '¿Puedo usar canciones de DSCPLS en videos, streams u otros contenidos?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Claro que sim! Para usos não comerciais, basta dar os devidos créditos e incluir um link para a música original. Se o uso for comercial, entre em contato com a gente antes.'
                ),
              ],
              [
                t(
                  'Só fique atento: algumas músicas utilizam samples de terceiros, que podem ter suas próprias restrições de uso. Nesses casos, dar créditos à DSCPLS não substitui as autorizações necessárias dos titulares desses samples.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Of course! For non-commercial use, just give proper credit and include a link to the original song. For commercial use, contact us first.'
                ),
              ],
              [
                t(
                  'Just heads up: some songs use third-party samples, which may carry their own usage restrictions. In those cases, crediting DSCPLS does not replace the required permissions from the sample rightsholders.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Claro que sí! Para usos no comerciales, basta con dar los créditos correspondientes e incluir un enlace a la canción original. Si el uso es comercial, contáctanos antes.'
                ),
              ],
              [
                t(
                  'Solo ten en cuenta: algunas canciones usan samples de terceros, que pueden tener sus propias restricciones de uso. En esos casos, dar créditos a DSCPLS no reemplaza las autorizaciones necesarias de los titulares de esos samples.'
                ),
              ],
            ],
          },
        },
      },
    ],
  },
  {
    id: 'contato',
    accent: '#FFE600',
    label: {
      pt: 'Contato e Trabalhos',
      en: 'Contact & Work',
      es: 'Contacto y Trabajos',
    },
    items: [
      {
        number: 15,
        q: {
          pt: 'Vocês fazem shows?',
          en: 'Do you play live shows?',
          es: '¿Hacen conciertos?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Ahh, como a gente queria. Ei, festivais independentes, nos contratem! Somos baratos :)'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Ugh, we wish. Hey, indie festivals, book us! We’re cheap :)'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Ay, cómo nos gustaría. ¡Ey, festivales independientes, contrátennos! Somos baratos :)'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 16,
        q: {
          pt: 'Vocês fazem turnês?',
          en: 'Do you go on tour?',
          es: '¿Hacen giras?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Ahh, como a gente queria. Ei, festivais independentes, nos contratem! Somos baratos :)'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Ugh, we wish. Hey, indie festivals, book us! We’re cheap :)'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'Ay, cómo nos gustaría. ¡Ey, festivales independientes, contrátennos! Somos baratos :)'
                ),
              ],
            ],
          },
        },
      },
      {
        number: 17,
        q: {
          pt: 'Como posso contratar a DSCPLS para feats, produções ou participações?',
          en: 'How can I book DSCPLS for features, production, or appearances?',
          es: '¿Cómo puedo contratar a DSCPLS para feats, producciones o participaciones?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t('Entre em contato pelo Instagram '),
                ext('@dscplsbnd', IG_URL),
                t(' ou pelo e-mail '),
                ext(EMAIL_LABEL, EMAIL_HREF),
                t('.'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t('Reach out on Instagram '),
                ext('@dscplsbnd', IG_URL),
                t(' or by email at '),
                ext(EMAIL_LABEL, EMAIL_HREF),
                t('.'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t('Contáctanos por Instagram '),
                ext('@dscplsbnd', IG_URL),
                t(' o por correo en '),
                ext(EMAIL_LABEL, EMAIL_HREF),
                t('.'),
              ],
            ],
          },
        },
      },
      {
        number: 18,
        q: {
          pt: 'Posso enviar uma demo para vocês ouvirem?',
          en: 'Can I send you a demo to listen to?',
          es: '¿Puedo enviarles un demo para que lo escuchen?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t('Claro! Envie pelo nosso '),
                ext('e-mail', EMAIL_HREF),
                t(' ou pelo '),
                ext('Instagram', IG_URL),
                t('.'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t('Of course! Send it via our '),
                ext('email', EMAIL_HREF),
                t(' or on '),
                ext('Instagram', IG_URL),
                t('.'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t('¡Claro! Envíalo a nuestro '),
                ext('correo', EMAIL_HREF),
                t(' o por '),
                ext('Instagram', IG_URL),
                t('.'),
              ],
            ],
          },
        },
      },
      {
        number: 19,
        q: {
          pt: 'A DSCPLS está aceitando novos integrantes?',
          en: 'Is DSCPLS accepting new members?',
          es: '¿DSCPLS está aceptando nuevos integrantes?',
        },
        a: {
          pt: {
            paragraphs: [[t('Não aceitamos :/ Maaaaas, fazemos feat!')]],
          },
          en: {
            paragraphs: [[t('Nope :/ Buuuut, we do features!')]],
          },
          es: {
            paragraphs: [[t('No aceptamos :/ Peeeero, ¡hacemos feat!')]],
          },
        },
      },
      {
        number: 20,
        q: {
          pt: 'Como posso entrar em contato com a DSCPLS?',
          en: 'How can I get in touch with DSCPLS?',
          es: '¿Cómo puedo ponerme en contacto con DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'A DSCPLS não é um coletivo, é uma dupla! Você pode falar com a gente pelas nossas redes sociais. Todos os links estão na '
                ),
                internal('página inicial do site', '/'),
                t('.'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'DSCPLS isn’t a collective, it’s a duo! You can reach us through our social media. All links are on the '
                ),
                internal('site’s homepage', '/'),
                t('.'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  'DSCPLS no es un colectivo, ¡es un dúo! Puedes hablar con nosotros por nuestras redes sociales. Todos los enlaces están en la '
                ),
                internal('página principal del sitio', '/'),
                t('.'),
              ],
            ],
          },
        },
      },
      {
        number: 21,
        q: {
          pt: 'A DSCPLS aceita parcerias com marcas?',
          en: 'Does DSCPLS accept brand partnerships?',
          es: '¿DSCPLS acepta colaboraciones con marcas?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t('Sim! Entre em contato pelo nosso '),
                ext('e-mail', EMAIL_HREF),
                t('.'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t('Yes! Reach out via our '),
                ext('email', EMAIL_HREF),
                t('.'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t('¡Sí! Escríbenos a nuestro '),
                ext('correo', EMAIL_HREF),
                t('.'),
              ],
            ],
          },
        },
      },
      {
        number: 22,
        q: {
          pt: 'Vocês fazem serviços de edição, produção audiovisual ou design para outras pessoas?',
          en: 'Do you offer editing, video production, or design services for others?',
          es: '¿Hacen servicios de edición, producción audiovisual o diseño para otras personas?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Não, nós mesmos fazemos tudo! Já é difícil o suficiente fazer coisa pra nós mesmos, quem dirá pros outros.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'No, we make everything ourselves! It’s already hard enough making stuff for us, let alone for other people.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡No, nosotros hacemos todo! Ya es bastante difícil hacer cosas para nosotros mismos, imagínate para los demás.'
                ),
              ],
            ],
          },
        },
      },
    ],
  },
  {
    id: 'comunidade',
    accent: '#00DF59',
    label: {
      pt: 'Comunidade e Loja',
      en: 'Community & Store',
      es: 'Comunidad y Tienda',
    },
    items: [
      {
        number: 23,
        q: {
          pt: 'Posso fazer fanart da DSCPLS?',
          en: 'Can I make DSCPLS fanart?',
          es: '¿Puedo hacer fanart de DSCPLS?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t('POR FAVOR!!! Nos marque no '),
                ext('Instagram', IG_URL),
                t(', queremos ver!'),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t('PLEASE!!! Tag us on '),
                ext('Instagram', IG_URL),
                t(', we wanna see it!'),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t('¡¡¡POR FAVOR!!! Etiquétanos en '),
                ext('Instagram', IG_URL),
                t(', ¡queremos verlo!'),
              ],
            ],
          },
        },
      },
      {
        number: 24,
        q: {
          pt: 'A loja da DSCPLS está funcionando?',
          en: 'Is the DSCPLS store working?',
          es: '¿La tienda de DSCPLS está funcionando?',
        },
        a: {
          pt: {
            paragraphs: [
              [t('A loja existe, mas está desativada no momento :/')],
            ],
          },
          en: {
            paragraphs: [
              [t('The store exists, but it’s currently deactivated :/')],
            ],
          },
          es: {
            paragraphs: [
              [t('La tienda existe, pero está desactivada por el momento :/')],
            ],
          },
        },
      },
      {
        number: 25,
        q: {
          pt: 'Vocês vendem produtos físicos?',
          en: 'Do you sell physical merch?',
          es: '¿Venden productos físicos?',
        },
        a: {
          pt: {
            paragraphs: [
              [
                t(
                  'Sim! Eles ficam disponíveis na nossa loja, que atualmente está desativada.'
                ),
              ],
            ],
          },
          en: {
            paragraphs: [
              [
                t(
                  'Yes! They’re available in our store, which is currently deactivated.'
                ),
              ],
            ],
          },
          es: {
            paragraphs: [
              [
                t(
                  '¡Sí! Están disponibles en nuestra tienda, que actualmente está desactivada.'
                ),
              ],
            ],
          },
        },
      },
    ],
  },
];
