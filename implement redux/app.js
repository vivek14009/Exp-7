import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from './cartSlice';

const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Smartphone', price: 500 },
  { id: 3, name: 'Headphones', price: 150 }
];

function ProductList() {
  const dispatch = useDispatch();
  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            <strong>{p.name}</strong>: ₹{p.price} {" "}
            <button onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong>: ₹{item.price} ×
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={e =>
                  dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))
                }
                style={{ width: '40px', margin: '0 8px' }}
              />
              <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      {items.length > 0 && <button onClick={() => dispatch(clearCart())}>Clear Cart</button>}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Redux Shopping Cart</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
