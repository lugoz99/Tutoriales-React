import { useEffect, useState } from 'react';

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
};

type TrafficLightState = 'red' | 'yellow' | 'green';

export const TrafficLightWithEffect = () => {
  const [light, setLight] = useState<TrafficLightState>('red');
  const [countDown, setCountDown] = useState(5);

  // Efecto 1: Contador que decrementa cada segundo
  useEffect(() => {
    // Configuramos un intervalo que se ejecuta cada 1000ms (1 segundo)
    const id = setInterval(() => {
      // Decrementamos el contador en 1
      setCountDown((c) => c - 1);
    }, 1000);

    // Función de limpieza: se ejecuta cuando el componente se desmonta
    // Esto evita memory leaks al limpiar el intervalo
    return () => clearInterval(id);
  }, []); // Array vacío: solo se ejecuta al montar el componente

  // Efecto 2: Cambiar la luz cuando el contador llega a 0
  useEffect(() => {
    // Si el contador no es 0, no hacemos nada
    if (countDown !== 0) return;

    // Programamos el cambio de estado de forma asíncrona usando setTimeout
    // Esto evita el problema de setState sincrónico dentro del efecto
    const timeoutId = setTimeout(() => {
      // Reseteamos el contador a 5
      setCountDown(5);

      // Cambiamos la luz al siguiente color
      setLight((current) => {
        if (current === 'red') return 'green'; // Rojo → Verde
        if (current === 'green') return 'yellow'; // Verde → Amarillo
        return 'red'; // Amarillo → Rojo
      });
    }, 0); // Ejecutar en el siguiente tick del event loop

    // Limpiamos el timeout si el componente se desmonta o countDown cambia
    return () => clearTimeout(timeoutId);
  }, [countDown]); // Se ejecuta cada vez que countDown cambia

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <h1 className="text-2xl text-white font-thin">Semáforo con UseEffect</h1>
        <h2 className="text-xl text-white">{countDown}</h2>

        <div className="w-64 bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${(countDown / 5) * 100}%` }}
          ></div>
        </div>

        <div
          className={`w-32 h-32 ${light === 'red' ? colors[light] : 'bg-gray-500'} rounded-full`}
        ></div>
        <div
          className={`w-32 h-32 ${light === 'yellow' ? colors[light] : 'bg-gray-500'} rounded-full`}
        ></div>
        <div
          className={`w-32 h-32 ${light === 'green' ? colors[light] : 'bg-gray-500'} rounded-full`}
        ></div>
      </div>
    </div>
  );
};
