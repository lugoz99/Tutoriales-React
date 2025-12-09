import type { FC } from 'react';
import type { Gif } from '../../mock-data/gif.mock';

interface Props {
  gifs: Gif[];
}

const GifList: FC<Props> = ({ gifs }) => {
  return (
    <>
      {gifs.map((gifItem: Gif) => (
        <div key={gifItem.id} className="gif-card">
          <img src={gifItem.url} alt={gifItem.title} />
          <h3>{gifItem.title}</h3>
          <p>
            {gifItem.width}x{gifItem.height} (1.5MB)
          </p>
        </div>
      ))}
    </>
  );
};

export default GifList;
