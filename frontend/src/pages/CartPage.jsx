import { useNavigate, Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import { API_URL } from "../api";
import { useEffect } from "react";

export default function CartPage({ setNumCartItems }) {
  const navigate = useNavigate();
  const { cart, isLoading, updateQuantity, removeItem } = useCart(setNumCartItems);

  // Update cart counter whenever cart items change
  useEffect(() => {
    if (cart) {
      const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      setNumCartItems(totalItems);
    }
  }, [cart, setNumCartItems]);

  if (isLoading) return <p className="text-center py-8">Loading cart...</p>;

  if (!cart || cart.items.length === 0)
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <Link
          to="/"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Go Shopping
        </Link>
      </div>
    );

  const getDiscountedPrice = (price, discount) =>
    discount > 0 ? (price - (price * discount) / 100).toFixed(2) : price;

  const total = cart.items.reduce((sum, item) => {
    const price = getDiscountedPrice(item.product.price, item.product.discount);
    return sum + price * item.quantity;
  }, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="grid gap-6">
        {cart.items.map((item) => {
          const discountedPrice = getDiscountedPrice(item.product.price, item.product.discount);
          const subtotal = (discountedPrice * item.quantity).toFixed(2);

          return (
            <div
              key={item.id}
              className="flex items-center justify-between border rounded-lg p-4 shadow-sm"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={`${API_URL}${item.product.image}`}
                  alt={item.product.name}
                  className="w-20 h-20 object-contain rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.product.name}</h3>
                  {item.product.discount > 0 ? (
                    <p className="text-sm text-gray-600">
                      ₹{discountedPrice}{" "}
                      <span className="line-through ml-1 text-gray-400">
                        ₹{item.product.price}
                      </span>{" "}
                      <span className="text-red-500 ml-1">
                        ({item.product.discount}% off)
                      </span>
                    </p>
                  ) : (
                    <p className="text-sm text-gray-600">₹{item.product.price}</p>
                  )}
                </div>
              </div>

              {/* Quantity + Subtotal */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity.mutate({
                        itemId: item.id,
                        quantity: Math.max(item.quantity - 1, 1),
                      })
                    }
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity.mutate({
                        itemId: item.id,
                        quantity: item.quantity + 1,
                      })
                    }
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
                <p className="font-medium">₹{subtotal}</p>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeItem.mutate(item.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      {/* Total + Checkout */}
      <div className="mt-8 text-right">
        <h2 className="text-xl font-semibold mb-4">Total: ₹{total.toFixed(2)}</h2>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
