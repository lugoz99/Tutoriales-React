import GifList from './gifs/components/GifList';
import PreviousSearches from './gifs/components/PreviousSearches';
import { useGifs } from './gifs/hooks/useGifs';
import { CustomHeader } from './shared/components/CustomHeader';
import CustomSearch from './shared/components/CustomSearch';

export const GiftApp = () => {
  const { handleSearch, handleTermClicked, gifs, previousTerms } = useGifs();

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
