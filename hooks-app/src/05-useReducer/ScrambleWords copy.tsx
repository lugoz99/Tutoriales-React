// 🧩 Juego de Palabras Desordenadas
// --------------------------------------------------
// 🎯 Objetivo:
// Adivinar la palabra correcta a partir de sus letras mezcladas.
//
// 🕹️ Reglas del juego:
// - Cada acierto suma 1 punto
// - El jugador puede cometer hasta MAX_ERRORS errores
// - El jugador puede saltar hasta MAX_SKIPS palabras
// - El juego termina cuando no hay más palabras o se superan los errores
// --------------------------------------------------

import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { SkipForward, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

// 📚 Lista base de palabras que se usarán en el juego
const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

// 🔀 Mezcla un arreglo para que el orden de las palabras sea aleatorio
const shuffleArray = (array: string[]) => [...array].sort(() => Math.random() - 0.5);

// 🔤 Desordena las letras de una palabra para mostrarla al jugador
const scrambleWord = (word: string = '') =>
  word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

// ❌ Máximo de errores permitidos antes de terminar el juego
const MAX_ERRORS = 3;

// ⏭️ Máximo de palabras que el jugador puede saltar
const MAX_SKIPS = 3;

export const ScrambleWords = () => {
  // --------------------------------------------------
  // 🎮 ESTADO DEL JUEGO
  // --------------------------------------------------

  // Lista de palabras (mezcladas) y posición actual
  const [words, setWords] = useState(() => shuffleArray(GAME_WORDS));
  const [currentIndex, setCurrentIndex] = useState(0);

  // Estado del jugador
  const [guess, setGuess] = useState(''); // Texto ingresado
  const [points, setPoints] = useState(0); // Puntos acumulados
  const [errors, setErrors] = useState(0); // Errores cometidos
  const [skips, setSkips] = useState(0); // Saltos usados

  // --------------------------------------------------
  // 🧠 ESTADO DERIVADO (NO useState)
  // --------------------------------------------------

  // Palabra actual según el índice
  const currentWord = words[currentIndex];

  // Palabra desordenada (solo se recalcula si cambia la palabra)
  const scrambledWord = useMemo(() => scrambleWord(currentWord), [currentWord]);

  // Determina si el juego terminó por errores
  const isGameOver = errors >= MAX_ERRORS;

  // --------------------------------------------------
  // 🔁 FUNCIONES AUXILIARES
  // --------------------------------------------------

  // Avanza a la siguiente palabra y limpia el input
  const nextWord = () => {
    setCurrentIndex((i) => i + 1);
    setGuess('');
  };

  // --------------------------------------------------
  // ✅ MANEJADORES DE EVENTOS
  // --------------------------------------------------

  // Se ejecuta al enviar una palabra
  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ✔️ Acierto
    if (guess === currentWord) {
      confetti({ particleCount: 100, spread: 120, origin: { y: 0.6 } });
      setPoints((p) => p + 1);
      nextWord();
      return;
    }

    // ❌ Error
    setErrors((e) => e + 1);
    setGuess('');
  };

  // Salta la palabra actual si aún hay saltos disponibles
  const handleSkip = () => {
    if (skips >= MAX_SKIPS) return;
    setSkips((s) => s + 1);
    nextWord();
  };

  // Reinicia completamente el juego
  const handlePlayAgain = () => {
    setWords(shuffleArray(GAME_WORDS));
    setCurrentIndex(0);
    setGuess('');
    setPoints(0);
    setErrors(0);
    setSkips(0);
  };

  // --------------------------------------------------
  // 🏁 FIN DEL JUEGO (no hay más palabras)
  // --------------------------------------------------

  if (!currentWord) {
    confetti({ particleCount: 100, spread: 120, origin: { y: 0.6 } });

    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold">Juego terminado 🎉</h2>
          <p>Puntaje: {points}</p>
          <p>Errores: {errors}</p>
          <p>Saltos: {skips}</p>
          <Button onClick={handlePlayAgain}>Jugar de nuevo</Button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // 🖼️ RENDER PRINCIPAL
  // --------------------------------------------------

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6 space-y-6">
          <h1 className="text-center text-3xl font-bold">Palabras desordenadas</h1>

          {/* Palabra desordenada */}
          <div className="flex justify-center gap-2">
            {scrambledWord.split('').map((letter, i) => (
              <div
                key={i}
                className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white font-bold rounded"
              >
                {letter}
              </div>
            ))}
          </div>

          {/* Input de adivinanza */}
          <form onSubmit={handleGuessSubmit} className="space-y-3">
            <Input
              value={guess}
              onChange={(e) => setGuess(e.target.value.toUpperCase().trim())}
              disabled={isGameOver}
            />
            <Button className="w-full" disabled={!guess || isGameOver}>
              Enviar
            </Button>
          </form>

          {/* Estadísticas */}
          <div className="grid grid-cols-3 text-center text-sm">
            <div>Puntos: {points}</div>
            <div>
              Errores: {errors}/{MAX_ERRORS}
            </div>
            <div>
              Saltos: {skips}/{MAX_SKIPS}
            </div>
          </div>

          {/* Acciones */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={handleSkip}
              disabled={isGameOver || skips >= MAX_SKIPS}
            >
              <SkipForward className="w-4 h-4 mr-1" /> Saltar
            </Button>
            <Button variant="outline" onClick={handlePlayAgain}>
              <Play className="w-4 h-4 mr-1" /> Reiniciar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
