import { useRef, useState } from 'react';
import type { Gif } from '../interfaces/gif';
import { getGifByQuery } from '../actions/get-gifs-by-query';

//const gifsCache: Record<string, Gif[]> = {}; // para que no apunte en un nuevo espacio en memoria
export const useGifs = () => {
  // si una pieza de estado, hay renderizado en los hooks
  const [previousTerms, setpreviousTerms] = useState<string[]>([]);

  const [gifs, setGifs] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({}); // inmutable en los rirender
  const handleTermClicked = async (term: string) => {
    // setpreviousTerms(term);
    // if (gifsCache[term]) {
    //   setGifs(gifsCache[term]);
    //   return;
    // }
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }

    const gifQuery = await getGifByQuery(term);
    setGifs(gifQuery);
  };

  const handleSearch = async (query: string = '') => {
    const cleanQuery = query.toLowerCase().trim();
    if (cleanQuery.length === 0 || previousTerms.includes(cleanQuery)) return;
    // primero posicion, resto
    setpreviousTerms([cleanQuery, ...previousTerms].slice(0, 7));

    const gifQuery = await getGifByQuery(query);
    setGifs(gifQuery);

    gifsCache.current[query] = gifs;
  };

  return {
    // Props
    gifs,
    // Methods
    handleSearch,
    handleTermClicked,
    previousTerms,
  };
};
