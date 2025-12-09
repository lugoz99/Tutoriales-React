import { useState } from 'react';

interface props {
  name: string;
  quantity?: number;
}

export const ItemCounter = ({ name, quantity = 1 }: props) => {
  const [count, setCount] = useState(quantity);

  const handleAdd = () => {
    setCount(count + 1);
  };

  const handleSubstract = () => {
    if (count == 1) return;
    setCount(count - 1);
  };
  return (
    <section
      style={{
        display: 'flex',
        gap: 10,
        alignItems: 'center',
      }}
    >
      <span style={{ width: 150 }}>{name}</span>
      <button onClick={handleAdd}>+1</button>
      <span>{count}</span>
      <button onClick={handleSubstract}>-1</button>
    </section>
  );
};
