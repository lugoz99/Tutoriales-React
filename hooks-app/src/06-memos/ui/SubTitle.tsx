import React from 'react';

interface Props {
  subTitle: string;

  onMyApi: () => void;
}

export const Subtitle = React.memo(({ subTitle, onMyApi }: Props) => {
  return (
    <>
      <h6 className="text-2xl font-bold">{subTitle}</h6>
      <button
        onCanPlay={onMyApi}
        className="bg-indigo-500 text-white px-2 rounded-md py-1 cursor-pointer"
      >
        Llamar a funcion
      </button>
    </>
  );
});
