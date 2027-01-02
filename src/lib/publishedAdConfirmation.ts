export interface PublishedAdSummary {
  id: number;
  slugUrl: string;
  title: string;
  category: string;
  price: number;
  priceType: string;
  location: string;
  status: 'active' | 'pending_approval';
  publishedAt: number;
}

const STORAGE_KEY = 'hitads_last_published_ad_v1';
const SUMMARY_EVENT = 'hitads_published_ad_updated';
const SUMMARY_TTL_MS = 30 * 60 * 1000; // 30 minutes

let cachedRaw: string | null | undefined = undefined;
let cachedParsed: PublishedAdSummary | null = null;

function parseSummary(raw: string | null): PublishedAdSummary | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PublishedAdSummary> | null;
    if (
      !parsed ||
      typeof parsed.id !== 'number' ||
      typeof parsed.title !== 'string' ||
      typeof parsed.slugUrl !== 'string' ||
      !parsed.slugUrl.startsWith('/') ||
      parsed.slugUrl.startsWith('//') ||
      typeof parsed.publishedAt !== 'number'
    ) {
      return null;
    }

    if (Date.now() - parsed.publishedAt > SUMMARY_TTL_MS) {
      return null;
    }

    return {
      id: parsed.id,
      slugUrl: parsed.slugUrl,
      title: parsed.title,
      category: typeof parsed.category === 'string' ? parsed.category : 'Classifieds',
      price: typeof parsed.price === 'number' ? parsed.price : 0,
      priceType: typeof parsed.priceType === 'string' ? parsed.priceType : 'amount',
      location: typeof parsed.location === 'string' ? parsed.location : 'Canada',
      status: parsed.status === 'pending_approval' ? 'pending_approval' : 'active',
      publishedAt: parsed.publishedAt,
    };
  } catch {
    return null;
  }
}

export function savePublishedAdSummary(
  summary: Omit<PublishedAdSummary, 'publishedAt'>
): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PublishedAdSummary = {
      ...summary,
      publishedAt: Date.now(),
    };
    const serialized = JSON.stringify(payload);
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = payload;
    window.dispatchEvent(new Event(SUMMARY_EVENT));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function readPublishedAdSummary(): PublishedAdSummary | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      if (cachedParsed && Date.now() - cachedParsed.publishedAt > SUMMARY_TTL_MS) {
        window.sessionStorage.removeItem(STORAGE_KEY);
        cachedRaw = null;
        cachedParsed = null;
      }
      return cachedParsed;
    }

    const parsed = parseSummary(raw);
    if (raw !== null && parsed === null) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      cachedRaw = null;
      cachedParsed = null;
      return null;
    }

    cachedRaw = raw;
    cachedParsed = parsed;
    return parsed;
  } catch {
    return null;
  }
}

export function getPublishedAdSummaryServerSnapshot(): PublishedAdSummary | null {
  return null;
}

export function subscribePublishedAdSummary(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(SUMMARY_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(SUMMARY_EVENT, handler);
  };
}

export function clearPublishedAdSummary(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
    cachedRaw = null;
    cachedParsed = null;
    window.dispatchEvent(new Event(SUMMARY_EVENT));
  } catch {
    // Ignore storage errors
  }
}
