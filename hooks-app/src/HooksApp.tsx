// import UseEffect from './02-useEffect/UseEffect';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/useRef';
// import { ScrambleWords } from './05-useReducer/ScrambleWords';
// import { MemoHook } from './06-memos/MemoHook';
// import { TasksApp } from './05-useReducer/TaskApp';

import { ProfessionalApp } from './09-useContext/ProfessionalApp';

// import { Suspense } from 'react';
// import { getUserAction } from './08-use-suspense/api/get-user.action';
// import { ClientInformation } from './08-use-suspense/ClientInformation';

// import { MemoCounter } from './06-memos/MemoCounter';
import { Toaster } from 'sonner';
export const HooksApp = () => {
  return (
    <>
      {/* <FocusScreen /> */}
      {/* <TasksApp /> */}
      {/* <ScrambleWords /> */}
      {/* <MemoHook /> */}
      {/* <MemoCounter /> */}
      {/* <Suspense
        fallback={
          <div className="bg-gradient flex flex-col">
            <h1 className="text-2xl">Cargando</h1>
          </div>
        }
      >
        <ClientInformation getUser={getUserAction(1001)} />
      </Suspense> */}
      <Toaster></Toaster>
      <ProfessionalApp />
    </>
  );
};
