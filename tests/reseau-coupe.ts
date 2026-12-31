/* Lancé avant chaque fichier de test : aucun ne touche au vrai réseau. Une demande qu'un test laisse derrière lui échoue,
   au lieu de partir pour de bon chez Discogs ou Apple une fois son faux réseau retiré. */
globalThis.fetch = (async () => { throw new TypeError("réseau coupé pendant les tests"); }) as typeof fetch;
