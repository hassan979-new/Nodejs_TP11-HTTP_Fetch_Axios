import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useFetch — hook personnalisé pour les requêtes HTTP
 *
 * @param {string} url         - URL à appeler
 * @param {object} options     - Options fetch + autoLoad (bool)
 * @returns {{ data, loading, error, execute, cancel }}
 */
function useFetch(url, options = {}) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // useRef instead of useState for the controller so it never triggers re-renders
  const controllerRef = useRef(null);

  // Annule la requête en cours s'il y en a une
  const cancel = useCallback(() => {
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
  }, []);

  // Lance (ou relance) la requête
  const execute = useCallback(async (overrideOptions = {}) => {
    cancel(); // annule toute requête précédente

    const newController = new AbortController();
    controllerRef.current = newController;

    const fetchOptions = {
      ...options,
      ...overrideOptions,
      signal: newController.signal,
    };

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, fetchOptions);

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      return result;
    } catch (err) {
      // AbortError is normal (component unmounted / new request started) — don't surface it
      if (err.name !== 'AbortError') {
        setError(err.message);
        throw err;
      }
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]); // options intentionally omitted to avoid infinite loops on inline objects

  // Exécution automatique au montage si autoLoad: true
  useEffect(() => {
    if (options.autoLoad) {
      execute();
    }
    return cancel; // annule la requête si le composant est démonté
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execute]);

  return { data, loading, error, execute, cancel };
}

export default useFetch;