import React, { useEffect, useState } from 'react';

interface Props {
  placeholder?: string;
  onQuery: (query: string) => void;
}

const CustomSearch = ({ placeholder = 'Search', onQuery }: Props) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onQuery(query);
    // setQuery('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  // cuando se monta el componente,
  // efectos deben hacer una tarea puntual
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 700);

    // funcion de limpieza, cuando el componente se va a desmontar o se vuelve a disparar el efecto
    return () => {
      console.log('Funcion de limpieza');
      clearTimeout(timeoutId);
    };
    //* Buena practica, especificar las dependencias del efecto
  }, [query, onQuery]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        // input controlado react maneja el estado
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          handleKeyDown(event);
        }}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default CustomSearch;
