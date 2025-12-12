# 📘 Introducción a React

React es una **biblioteca de JavaScript** diseñada para construir interfaces de usuario de forma eficiente y modular. Se basa en la creación de componentes reutilizables y en un manejo rápido del DOM a través del _Virtual DOM_.

---

## 🚀 Características principales

### ✔ Basado en componentes

React permite dividir la interfaz en piezas independientes llamadas **componentes**, lo que hace que el código sea más fácil de mantener y reutilizar.

### ✔ Virtual DOM

En lugar de trabajar directamente con el DOM real (lento), React usa una representación virtual que permite hacer actualizaciones más eficientes.

### ✔ JSX

React usa **JSX**, una extensión de JavaScript que permite escribir estructuras similares a HTML dentro del código.

### ✔ Unidirectional Data Flow

Los datos fluyen en una sola dirección (de padre a hijo), lo que facilita entender cómo cambia el estado de la aplicación.

---

## 📦 Instalación con Vite

Vite es un **compilador web rápido (speed web compiler)** que ofrece un entorno moderno para desarrollar aplicaciones con React.

### ▶ Crear un proyecto con Vite

```bash
npm create vite
```

![alt text](image.png)

## Representación de valores booleanos en React

Los valores booleanos no se muestran visualmente en JSX.

### Esto no renderiza nada:

````jsx
<div>{true}</div>
## Uso recomendado con operador ternario

jsx
{isActive ? "Activo" : "Inactivo"}


---

## Mostrar objetos con JSON.stringify

React no puede renderizar objetos directamente, por lo que es necesario convertirlos a texto:

```jsx
<div>{JSON.stringify(obj)}</div>
````

---

# Props en React con TypeScript (TSX)

En React con TypeScript, los **props** se tipan usando interfaces o tipos.

## 1. Definir Props con una Interface

```tsx
interface SaludoProps {
  nombre: string;
  edad: number;
}

function Saludo({ nombre, edad }: SaludoProps) {
  return (
    <h2>
      Hola {nombre}, tienes {edad} años.
    </h2>
  );
}
```

Uso:

```tsx
<Saludo nombre="Ana" edad={17} />
```

---

## 2. Props Opcionales

```tsx
interface CardProps {
  titulo: string;
  descripcion?: string;
}

function Card({ titulo, descripcion }: CardProps) {
  return (
    <div>
      <h3>{titulo}</h3>
      <p>{descripcion ?? 'Sin descripción'}</p>
    </div>
  );
}
```

---

## 3. Props con Funciones

```tsx
interface BotonProps {
  texto: string;
  onClick: () => void;
}

function Boton({ texto, onClick }: BotonProps) {
  return <button onClick={onClick}>{texto}</button>;
}
```

Uso:

```tsx
<Boton texto="Guardar" onClick={() => console.log('Guardado')} />
```

---

## 4. Props con Arrays

```tsx
interface ListaProps {
  items: string[];
}

function Lista({ items }: ListaProps) {
  return (
    <ul>
      {items.map((i, idx) => (
        <li key={idx}>{i}</li>
      ))}
    </ul>
  );
}
```

---

## 5. Props con Objetos

```tsx
interface Usuario {
  nombre: string;
  online: boolean;
}

interface UsuarioCardProps {
  user: Usuario;
}

function UsuarioCard({ user }: UsuarioCardProps) {
  return (
    <p>
      {user.nombre} está {user.online ? 'online' : 'offline'}
    </p>
  );
}
```

---

## 6. Props Children

```tsx
interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return <div className="contenedor">{children}</div>;
}
```

Uso:

```tsx
<Layout>
  <h1>Bienvenido</h1>
</Layout>
```

---

## 7. Props con Valores Predeterminados

```tsx
interface AvatarProps {
  imagen?: string;
}

function Avatar({ imagen = '/default.png' }: AvatarProps) {
  return <img src={imagen} alt="avatar" />;
}
```

---

## Iterar un objeto en React

Para iterar un array u objeto iterable en React se utiliza **`.map()`**.

Algo importante es que la **propiedad `key` no debe ser el índice (`index`)**, porque es una mala práctica y puede causar problemas al actualizar la UI.

```tsx
const usuarios = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Luis' },
  { id: 3, nombre: 'Marta' },
];

function ListaUsuarios() {
  return (
    <ul>
      {usuarios.map((user) => (
        <li key={user.id}>{user.nombre}</li>
      ))}
    </ul>
  );
}
```

---

## Uso sencillo del hook useState

El hook **useState** permite manejar estado dentro de un componente funcional.

```tsx
import { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <p>Valor: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Aumentar</button>
    </div>
  );
}
```

**Explicación rápida:**

- `contador` → valor del estado
- `setContador` → función para actualizarlo
- ## `useState(0)` → valor inicial

## Custom Hooks

nos ayuda separar la logica de nuestros componentes
