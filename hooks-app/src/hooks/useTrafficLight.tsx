import { useEffect, useState } from 'react';

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
};

type TrafficLightState = 'red' | 'yellow' | 'green';

export const useTrafficLight = () => {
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
  return {
    colors,
    countDown,
    light,
    percentage: (countDown / 5) * 100,
  };
};
