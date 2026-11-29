import { Language } from './i18n';

const PORTUGUESE_COUNTRIES = new Set([
  'BR', // Brasil
  'PT', // Portugal
  'AO', // Angola
  'MZ', // Moçambique
  'CV', // Cabo Verde
  'GW', // Guiné-Bissau
  'ST', // São Tomé e Príncipe
  'TL', // Timor-Leste
  'MO', // Macau
]);

const SPANISH_AND_LATAM_COUNTRIES = new Set([
  'ES', // Espanha
  'MX', // México
  // América Central
  'GT', // Guatemala
  'HN', // Honduras
  'SV', // El Salvador
  'NI', // Nicarágua
  'CR', // Costa Rica
  'PA', // Panamá
  // Caribe latino / hispanofalante
  'CU', // Cuba
  'DO', // República Dominicana
  'PR', // Porto Rico
  // América do Sul (exceto Brasil)
  'AR', // Argentina
  'BO', // Bolívia
  'CL', // Chile
  'CO', // Colômbia
  'EC', // Equador
  'PY', // Paraguai
  'PE', // Peru
  'UY', // Uruguai
  'VE', // Venezuela
  // Outros territórios hispanofalantes / América Latina
  'GQ', // Guiné Equatorial
]);

const NORTH_AMERICA_NON_MEXICO = new Set([
  'US', // Estados Unidos
  'CA', // Canadá
  'BM', // Bermudas
  'GL', // Groenlândia
  'PM', // Saint-Pierre e Miquelon
]);

/**
 * Mapeia o código do país (ISO 3166-1 alpha-2) e continente opcional para o idioma do site:
 * - Brasil, Portugal e países lusófonos -> 'pt'
 * - América Latina (exceto Brasil) ou Espanha -> 'es'
 * - América do Norte (exceto México) e restante do mundo -> 'en'
 */
export function mapLocationToLanguage(
  countryCode?: string | null,
  continentCode?: string | null
): Language {
  const cc = countryCode?.trim().toUpperCase() || '';
  const cont = continentCode?.trim().toUpperCase() || '';

  if (PORTUGUESE_COUNTRIES.has(cc)) {
    return 'pt';
  }

  if (SPANISH_AND_LATAM_COUNTRIES.has(cc)) {
    return 'es';
  }

  if (NORTH_AMERICA_NON_MEXICO.has(cc)) {
    return 'en';
  }

  // Qualquer outro país/território na América do Sul que não seja o Brasil -> Espanhol
  if (cont === 'SA' && cc !== 'BR') {
    return 'es';
  }

  // América do Norte (fora do México) ou demais regiões -> Inglês
  return 'en';
}

const PT_TIMEZONES = new Set([
  'America/Sao_Paulo',
  'America/Fortaleza',
  'America/Recife',
  'America/Bahia',
  'America/Belem',
  'America/Manaus',
  'America/Cuiaba',
  'America/Campo_Grande',
  'America/Porto_Velho',
  'America/Boa_Vista',
  'America/Rio_Branco',
  'America/Maceio',
  'America/Araguaina',
  'America/Noronha',
  'America/Santarem',
  'America/Eirunepe',
  'Europe/Lisbon',
  'Atlantic/Azores',
  'Atlantic/Madeira',
  'Africa/Luanda',
  'Africa/Maputo',
  'Atlantic/Cape_Verde',
  'Africa/Bissau',
  'Africa/Sao_Tome',
  'Asia/Dili',
]);

const ES_TIMEZONE_PREFIXES = [
  'America/Argentina/',
];

const ES_TIMEZONES = new Set([
  'Europe/Madrid',
  'Atlantic/Canary',
  'Africa/Ceuta',
  'America/Mexico_City',
  'America/Cancun',
  'America/Merida',
  'America/Monterrey',
  'America/Tijuana',
  'America/Chihuahua',
  'America/Mazatlan',
  'America/Hermosillo',
  'America/Ojinaga',
  'America/Matamoros',
  'America/Ciudad_Juarez',
  'America/Bahia_Banderas',
  'America/Buenos_Aires',
  'America/Cordoba',
  'America/Rosario',
  'America/Mendoza',
  'America/Salta',
  'America/Jujuy',
  'America/Tucuman',
  'America/Catamarca',
  'America/La_Rioja',
  'America/San_Juan',
  'America/San_Luis',
  'America/Rio_Gallegos',
  'America/Ushuaia',
  'America/Santiago',
  'America/Punta_Arenas',
  'Pacific/Easter',
  'America/Bogota',
  'America/Lima',
  'America/Caracas',
  'America/La_Paz',
  'America/Asuncion',
  'America/Montevideo',
  'America/Guayaquil',
  'Pacific/Galapagos',
  'America/Guatemala',
  'America/Tegucigalpa',
  'America/Managua',
  'America/Costa_Rica',
  'America/Panama',
  'America/El_Salvador',
  'America/Havana',
  'America/Santo_Domingo',
  'America/Puerto_Rico',
]);

const EN_NORTH_AMERICA_TIMEZONES = new Set([
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Phoenix',
  'America/Anchorage',
  'Pacific/Honolulu',
  'America/Detroit',
  'America/Boise',
  'America/Juneau',
  'America/Sitka',
  'America/Metlakatla',
  'America/Yakutat',
  'America/Nome',
  'America/Adak',
  'America/Toronto',
  'America/Vancouver',
  'America/Edmonton',
  'America/Winnipeg',
  'America/Halifax',
  'America/St_Johns',
  'America/Regina',
  'America/Moncton',
  'America/Glace_Bay',
  'America/Goose_Bay',
  'America/Whitehorse',
  'America/Yellowknife',
  'America/Iqaluit',
  'Europe/London',
  'Europe/Dublin',
  'Pacific/Auckland',
]);

/**
 * Fallback instantâneo baseado no fuso horário do navegador e idioma do sistema.
 */
export function guessLanguageFromBrowser(): Language {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      if (PT_TIMEZONES.has(tz)) return 'pt';
      if (
        ES_TIMEZONES.has(tz) ||
        ES_TIMEZONE_PREFIXES.some((prefix) => tz.startsWith(prefix))
      ) {
        return 'es';
      }
      if (
        EN_NORTH_AMERICA_TIMEZONES.has(tz) ||
        tz.startsWith('America/Indiana/') ||
        tz.startsWith('America/Kentucky/') ||
        tz.startsWith('America/North_Dakota/') ||
        tz.startsWith('Australia/')
      ) {
        return 'en';
      }
    }
  } catch {
    // Ignora erro caso Intl não esteja disponível
  }

  if (typeof navigator !== 'undefined') {
    const langs = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    for (const raw of langs) {
      const lower = (raw || '').toLowerCase();
      if (lower.startsWith('pt')) return 'pt';
      if (lower.startsWith('es')) return 'es';
      if (lower.startsWith('en')) return 'en';
    }
  }

  return 'pt';
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 2500): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Identifica o país do visitante via geolocalização por IP (com múltiplos provedores de fallback)
 * e retorna o idioma correspondente. Caso todas as consultas falhem, usa o fallback do navegador.
 */
export async function detectLanguageByLocation(): Promise<Language> {
  // 1. api.country.is (rápido, gratuito, CORS liberado)
  try {
    const data = await fetchJsonWithTimeout('https://api.country.is/');
    if (data?.country) {
      return mapLocationToLanguage(data.country);
    }
  } catch {
    // Tenta próximo provedor
  }

  // 2. get.geojs.io
  try {
    const data = await fetchJsonWithTimeout('https://get.geojs.io/v1/ip/country.json');
    if (data?.country) {
      return mapLocationToLanguage(data.country);
    }
  } catch {
    // Tenta próximo provedor
  }

  // 3. ipwho.is (retorna country_code e continent_code)
  try {
    const data = await fetchJsonWithTimeout('https://ipwho.is/');
    if (data?.success && data?.country_code) {
      return mapLocationToLanguage(data.country_code, data.continent_code);
    }
  } catch {
    // Tenta próximo provedor
  }

  // 4. ipapi.co
  try {
    const data = await fetchJsonWithTimeout('https://ipapi.co/json/');
    if (data?.country_code) {
      return mapLocationToLanguage(data.country_code, data.continent_code);
    }
  } catch {
    // Fallback final para fuso horário / idioma do navegador
  }

  return guessLanguageFromBrowser();
}
