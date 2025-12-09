import { useState } from 'react';
import GifList from './gifs/components/GifList';
import PreviousSearches from './gifs/components/PreviousSearches';
import { CustomHeader } from './shared/components/CustomHeader';
import CustomSearch from './shared/components/CustomSearch';
import { getGifByQuery } from './gifs/actions/get-gifs-by-query';
import type { Gif } from './gifs/interfaces/gif';

export const GiftApp = () => {
  const [previousTerms, setpreviousTerms] = useState<string[]>([]);

  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClicked = (term: string) => {
    // setpreviousTerms(term);
    console.log(term);
  };

  const handleSearch = async (query: string = '') => {
    const cleanQuery = query.toLowerCase().trim();
    if (cleanQuery.length === 0 || previousTerms.includes(cleanQuery)) return;
    // primero posicion, resto
    setpreviousTerms([cleanQuery, ...previousTerms].slice(0, 7));

    const gifQuery = await getGifByQuery(query);
    setGifs(gifQuery);
  };

  return (
    <>
      {/* Header */}
      <CustomHeader title="Gif Serch" description="Find out and share the perfect gif" />
      {/* Serch */}
      <CustomSearch placeholder="Search Gif" onQuery={(query: string) => handleSearch(query)} />
      {/* Busquedad previas */}
      {/* (term:string)=>handleclicked(term) */}
      <PreviousSearches searches={previousTerms} onLabelClick={handleTermClicked} />
      {/* Section Gifs */}

      <div className="gifs-container">
        <GifList gifs={gifs} />
      </div>
    </>
  );
};
