import { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

function CartProvider({ children }) {
  let storedCart = [];
  try {
    const raw = localStorage.getItem('cart');
    if (raw) storedCart = JSON.parse(raw);
  } catch (e) {
    storedCart = [];
  }

  const [cart, setCart] = useState(storedCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(item) {
    setCart(function (prevCart) {
      let existing = prevCart.find(function (cartItem) {
        return cartItem.id === item.id;
      });

      if (existing) {
        return prevCart.map(function (cartItem) {
          if (cartItem.id === item.id) {
            return { ...cartItem, quantity: cartItem.quantity + 1 };
          }
          return cartItem;
        });
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  }

  function removeFromCart(id) {
    setCart(function (prevCart) {
      return prevCart.filter(function (item) {
        return item.id !== id;
      });
    });
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(function (prevCart) {
        return prevCart.map(function (item) {
          if (item.id === id) {
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
      });
    }
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart: cart,
        addToCart: addToCart,
        removeFromCart: removeFromCart,
        updateQuantity: updateQuantity,
        clearCart: clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export { CartContext, CartProvider };