import {useNavigate} from "react-router-dom";
import {FiShoppingCart} from "react-icons/fi";

function Product({product}) {
  const navigate = useNavigate();
  const dummyPrice = (product.id * 2 + 9).toFixed(2);

  return (
    <div className="bg-white shadow rounded p-4 flex flex-col items-center">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded mb-4"
      />
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-orange-600 font-bold mb-2">${dummyPrice}</p>
      <button
        onClick={() =>
          navigate(`/product/${product.id}`, {state: {dummyPrice}})
        }
        className="flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
      >
        <FiShoppingCart />
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
