import { type FC } from 'react';

interface Props {
  searches: string[];
  onLabelClick: (term: string) => void;
}

const PreviousSearches: FC<Props> = ({ searches, onLabelClick }) => {
  return (
    <div className="previous-searches">
      <h2>Previuos Searches</h2>
      <ul className="previous-searches-list">
        {searches.map((term) => (
          <li onClick={() => onLabelClick} key={term}>
            {term}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PreviousSearches;
