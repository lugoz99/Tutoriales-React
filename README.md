# 📘 React con TypeScript - Guía Rápida

---

## 📑 Contenido

1. [Introducción](#introducción)
2. [Instalación](#instalación)
3. [JSX](#jsx)
4. [Props](#props)
5. [Listas](#listas)
6. [useState](#usestate)
7. [useEffect](#useeffect)
8. [Custom Hooks](#custom-hooks)

---

## Introducción

**React:** Biblioteca JavaScript para construir UIs con componentes reutilizables.

**Características:**

- Componentes
- Virtual DOM
- JSX
- Flujo unidireccional de datos

---

## Instalación

```bash
npm create vite@latest
# Selecciona React → TypeScript
npm install
npm run dev
```

---

## JSX

### Booleanos

No se renderizan. Usar operador ternario:

```tsx
<div>{isActive ? 'Activo' : 'Inactivo'}</div>
```

### Objetos

No se pueden renderizar directamente:

```tsx
// ❌ Error
<div>{user}</div>

// ✅ Acceder a propiedades
<div>{user.nombre}</div>
```

---

## Props

Datos que pasan de padre a hijo. Se tipan con interfaces:

```tsx
interface SaludoProps {
  nombre: string;
  edad?: number; // Opcional
}

function Saludo({ nombre, edad = 18 }: SaludoProps) {
  return (
    <h2>
      Hola {nombre}, {edad} años
    </h2>
  );
}
```

**Tipos comunes:**

```tsx
// Funciones
onClick: () => void

// Children
children: React.ReactNode

// Unión de tipos
tipo: 'success' | 'error' | 'warning'
```

---

## Listas

Usar `.map()` con `key` **única**:

```tsx
const usuarios = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Luis' },
];

<ul>
  {usuarios.map((user) => (
    <li key={user.id}>{user.nombre}</li>
  ))}
</ul>;
```

**⚠️ NO usar index como key** (solo si la lista nunca cambia)

---

## useState

Maneja estado en componentes funcionales:

```tsx
const [count, setCount] = useState(0);

// Actualizar
setCount(5);

// Forma funcional (cuando depende del anterior)
setCount((prev) => prev + 1);
```

**Múltiples estados:**

```tsx
const [nombre, setNombre] = useState('');
const [edad, setEdad] = useState(0);
const [activo, setActivo] = useState(false);
```

**Objetos:**

```tsx
const [user, setUser] = useState({ nombre: '', email: '' });

// Actualizar una propiedad
setUser({ ...user, nombre: 'Ana' });
```

---

## useEffect

Sincroniza con sistemas externos (APIs, timers, eventos).

### Sintaxis

```tsx
useEffect(() => {
  // Código del efecto

  return () => {
    // Limpieza (opcional)
  };
}, [dependencias]);
```

### Tres formas de uso

#### 1. Sin dependencias → Cada render

```tsx
useEffect(() => {
  console.log('Cada render');
});
```

#### 2. Array vacío → Una sola vez (al montar)

```tsx
useEffect(() => {
  console.log('Solo al montar');
}, []);
```

#### 3. Con dependencias → Cuando cambian

```tsx
useEffect(() => {
  console.log('Cuando count cambia');
}, [count]);
```

---

### Limpieza (Cleanup)

Se ejecuta antes de re-ejecutar el efecto o al desmontar:

```tsx
useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);

  return () => clearInterval(id); // Limpieza
}, []);
```

**Casos comunes:**

- `clearInterval` / `clearTimeout`
- `removeEventListener`
- Cerrar conexiones (WebSocket)
- Cancelar peticiones (AbortController)

---

### Reglas de dependencias

✅ **Incluir TODO lo que uses del scope externo:**

```tsx
useEffect(() => {
  console.log(count, name); // Usas count y name
}, [count, name]); // Ambos en dependencias
```

❌ **No omitir dependencias:**

```tsx
useEffect(() => {
  console.log(count); // Usa count
}, []); // ❌ Falta count
```

---

### Ejemplo: Semáforo

```tsx
import { useEffect, useState } from 'react';

type Light = 'red' | 'yellow' | 'green';

function TrafficLight() {
  const [light, setLight] = useState<Light>('red');
  const [countDown, setCountDown] = useState(5);

  // Efecto 1: Contador cada segundo
  useEffect(() => {
    const id = setInterval(() => setCountDown((c) => c - 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Efecto 2: Cambiar luz cuando countDown = 0
  useEffect(() => {
    if (countDown !== 0) return;

    setTimeout(() => {
      setCountDown(5);
      setLight((curr) => {
        if (curr === 'red') return 'green';
        if (curr === 'green') return 'yellow';
        return 'red';
      });
    }, 0);
  }, [countDown]);

  return (
    <div>
      <h1>Semáforo: {countDown}s</h1>
      <div className={light === 'red' ? 'bg-red-500' : 'bg-gray-500'} />
      <div className={light === 'yellow' ? 'bg-yellow-500' : 'bg-gray-500'} />
      <div className={light === 'green' ? 'bg-green-500' : 'bg-gray-500'} />
    </div>
  );
}
```

**¿Por qué `setTimeout` con delay 0?**

Hace el `setState` asíncrono, evitando el warning de "cascading renders".

---

### Ejemplo: Fetch API

```tsx
function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetch(`/api/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) setUser(data);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (loading) return <p>Cargando...</p>;
  return <div>{user?.name}</div>;
}
```

**Flag `isMounted`:** Evita actualizar estado en componente desmontado.

---

### Errores comunes

❌ **Loop infinito:**

```tsx
useEffect(() => {
  setCount(count + 1); // Re-render infinito
});
```

❌ **No limpiar:**

```tsx
useEffect(() => {
  setInterval(() => {}, 1000); // Memory leak
}, []);
```

❌ **Omitir dependencias:**

```tsx
useEffect(() => {
  console.log(count); // Usa count pero no está en deps
}, []);
```

---

## Custom Hooks

Funciones que **encapsulan lógica reutilizable** usando hooks.

**Reglas:**

- Empezar con `use`
- Pueden usar otros hooks
- Seguir las reglas de hooks

---

### Ejemplo 1: useCounter

```tsx
// hooks/useCounter.ts
import { useState } from 'react';

export function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initial);

  return { count, increment, decrement, reset };
}
```

**Uso:**

```tsx
function Counter() {
  const { count, increment, decrement, reset } = useCounter(10);

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

---

### Ejemplo 2: useFetch

```tsx
// hooks/useFetch.ts
import { useEffect, useState } from 'react';

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setData(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading, error };
}
```

**Uso:**

```tsx
interface User {
  id: number;
  name: string;
}

function UserList() {
  const { data, loading, error } = useFetch<User[]>('/api/users');

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

---

### Ejemplo 3: useLocalStorage

```tsx
// hooks/useLocalStorage.ts
import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
```

**Uso:**

```tsx
function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Tema: {theme}</button>
  );
}
```

---

### Ejemplo 4: useToggle

```tsx
// hooks/useToggle.ts
import { useState } from 'react';

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);

  const toggle = () => setValue((prev) => !prev);
  const setTrue = () => setValue(true);
  const setFalse = () => setValue(false);

  return { value, toggle, setTrue, setFalse };
}
```

**Uso:**

```tsx
function Menu() {
  const { value: isOpen, toggle } = useToggle();

  return (
    <div>
      <button onClick={toggle}>Toggle Menu</button>
      {isOpen && <nav>Menú contenido</nav>}
    </div>
  );
}
```

---

## 📚 Resumen

| Concepto         | Uso                                 |
| ---------------- | ----------------------------------- |
| **Props**        | Pasar datos padre → hijo            |
| **useState**     | Manejar estado local                |
| **useEffect**    | Sincronizar con sistemas externos   |
| **Custom Hooks** | Reutilizar lógica entre componentes |

### Buenas Prácticas

✅ **Hacer:**

- Usar `key` única en listas
- Limpiar efectos (cleanup)
- Forma funcional de setState cuando depende del anterior
- Incluir todas las dependencias en useEffect
- Crear custom hooks para lógica repetida

❌ **Evitar:**

- Index como key en listas dinámicas
- Omitir dependencias en useEffect
- No limpiar intervalos/eventos
- setState sincrónico dentro de useEffect

---

## 🔗 Recursos

- [Documentación oficial de React](https://react.dev)
- [useEffect](https://react.dev/reference/react/useEffect)
- [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
