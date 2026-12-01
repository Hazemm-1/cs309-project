
import { useOutletContext } from "react-router";

function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useOutletContext();

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const contactSeller = () => {
    alert("You can contact the sellers here!");
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>My Shopping Cart</h1>

        <p className="cart-subtitle">
          Review your selected items before contacting sellers.
        </p>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty!</h2>
            <p>Add some products to your cart.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>

                  <div className="cart-item-info">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="cart-item-image"
                      />
                    )}

                    <h3>{item.title}</h3>
                    <p>{item.price} EGP</p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>

                  <p className="item-total">
                    {item.price * item.quantity} EGP
                  </p>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="total-row">
                <span>Total:</span>
                <strong>{totalPrice} EGP</strong>
              </div>

              <button
                className="contact-button"
                onClick={contactSeller}
              >
                Contact Sellers
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;
