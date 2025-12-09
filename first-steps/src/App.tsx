import './App.css';
import { ItemCounter } from './shopping-cart/ItemCounter';

interface ItemInCart {
  productName: string;
  quantity?: number;
}

const itemsInCart: ItemInCart[] = [
  {
    productName: 'Nintendo Swithc 2',
    quantity: 1,
  },
  {
    productName: 'Pro Controller',
    quantity: 2,
  },
  {
    productName: 'Super Smash',
    quantity: 5,
  },
];
function App() {
  return (
    <>
      <h1>Carrito de compras</h1>

      {/* <ItemCounter name="Nintendo Switch 2" quantity={2} />
      <ItemCounter name="Pro controller" quantity={1} />
      <ItemCounter name="Super Smash" quantity={2} /> */}

      {itemsInCart.map(({ productName, quantity }) => (
        <ItemCounter key={productName} name={productName} quantity={quantity} />
      ))}
    </>
  );
}

export default App;
