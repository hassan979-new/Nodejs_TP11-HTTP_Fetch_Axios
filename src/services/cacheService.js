import axios from 'axios';

// ── CacheService ───────────────────────────────────────────────────────────
class CacheService {
  constructor(ttl = 60000) { // default TTL: 1 minute
    this.cache = new Map();
    this.ttl   = ttl;
  }

  // Retourne la valeur si elle existe et n'est pas expirée, sinon null
  get(key) {
    const item = this.cache.get(key);

    if (item && item.expiry > Date.now()) {
      return item.value;
    }

    // Supprime automatiquement les entrées expirées
    if (item) this.cache.delete(key);
    return null;
  }

  // Stocke une valeur avec une expiration
  set(key, value, customTtl) {
    const expiry = Date.now() + (customTtl || this.ttl);
    this.cache.set(key, { value, expiry });
  }

  delete(key)  { this.cache.delete(key); }
  clear()      { this.cache.clear(); }

  // Purge toutes les entrées expirées (appelé périodiquement)
  cleanup() {
    const now = Date.now();
    for (const [key, item] of this.cache.entries()) {
      if (item.expiry <= now) this.cache.delete(key);
    }
  }
}

// Instance singleton partagée dans toute l'application
const cacheService = new CacheService();

// Nettoyage automatique toutes les 5 minutes
setInterval(() => cacheService.cleanup(), 300_000);

export default cacheService;

// ── fetchWithCache ─────────────────────────────────────────────────────────
/**
 * Effectue une requête Axios avec mise en cache automatique.
 *
 * @param {string} url
 * @param {object} options  - { ttl?, skipCache?, ...axiosOptions }
 */
export async function fetchWithCache(url, options = {}) {
  const { ttl, skipCache, ...axiosOptions } = options;

  // Clé unique basée sur l'URL + les options de la requête
  const cacheKey = `${url}-${JSON.stringify(axiosOptions)}`;

  if (!skipCache) {
    const cached = cacheService.get(cacheKey);
    if (cached) {
      console.log(`[cache HIT] ${url}`);
      return cached;
    }
  }

  console.log(`[cache MISS] ${url}`);

  try {
    const response = await axios(url, axiosOptions);
    cacheService.set(cacheKey, response.data, ttl);
    return response.data;
  } catch (error) {
    console.error(`[fetchWithCache] Erreur pour: ${url}`, error);
    throw error;
  }
}