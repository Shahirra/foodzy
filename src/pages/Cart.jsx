import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/cartSlice";
import { FiTrash } from "react-icons/fi";

function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return <p className="text-center mt-10 text-gray-600">Your cart is empty.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-orange-600">Your Cart</h2>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between border p-4 rounded shadow gap-4"
          >
            {/* Image and Info */}
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">
                  {item.quantity} x ${item.price.toFixed(2)} ={" "}
                  <span className="text-orange-600 font-semibold">
                    ${(item.quantity * item.price).toFixed(2)}
                  </span>
                </p>
              </div>
            </div>

            {/* Quantity Controls & Remove */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
                className="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
              >
                −
              </button>
              <span className="font-semibold">{item.quantity}</span>
              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
                className="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-600 hover:text-red-700 text-xl"
                title="Remove item"
              >
                <FiTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total Price */}
      <div className="text-right mt-8">
        <h3 className="text-2xl font-bold text-gray-800">
          Total: <span className="text-orange-600">${totalPrice.toFixed(2)}</span>
        </h3>
      </div>
    </div>
  );
}

export default Cart;
