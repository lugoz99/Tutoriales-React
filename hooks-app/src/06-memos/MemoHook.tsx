import { useCallback, useState } from 'react';
import { MyTitle } from './ui/MyTitle';
import { Subtitle } from './ui/SubTitle';

// Algo aufera aqui como una fucnion no cambia entre riredneer, por tnsyon nok sr memoriza
export const MemoHook = () => {
  const [title, setTitle] = useState('Hello');
  const [subtitle, setSubTitle] = useState('Word');

  const handleMyCallApi = useCallback(() => {
    console.log('LLAMAR API');
  }, []);
  return (
    <div className="bg-linear-0 flex flex-col gap-4">
      <h1 className="text-2xl text-white font-thin">Memo App</h1>
      {/* ------ */}
      <MyTitle title={title} />
      <Subtitle subTitle={subtitle} onMyApi={handleMyCallApi} />
      {/* ------ */}
      <button
        onClick={() => setTitle('Hola')}
        className="bg-blue-500 rounder-md px-4 py-2 cursor-pointer"
      >
        Cambiar titulo
      </button>
      <button
        onClick={() => setSubTitle('world')}
        className="bg-blue-500 rounder-md px-4 py-2 cursor-pointer"
      >
        Cambiar Subtitulo
      </button>
    </div>
  );
};
