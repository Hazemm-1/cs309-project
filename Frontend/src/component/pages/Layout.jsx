// import { useState } from "react";
// import { Outlet } from "react-router";
// import Navbar from "../Navbar/Navbar";

// export default function Layout() {
//   const [cart, setCart] = useState([]);

//   return (
//     <>
//       <Navbar cartCount={cart.length} />
//       <Outlet context={{ addToCart: (item) => setCart((c) => [...c, item]) }} />
//     </>
//   );
// }


import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "../Navbar/Navbar";

export default function Layout() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...previousCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  return (
    <>
      <Navbar cartCount={cart.reduce((total, item) => total + item.quantity, 0)} />

      <Outlet
        context={{
          cart,
          addToCart,
          removeFromCart,
          increaseQuantity,
          decreaseQuantity,
        }}
      />
    </>
  );
}
