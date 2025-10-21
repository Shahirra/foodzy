import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { FiArrowLeft, FiMinus, FiPlus } from "react-icons/fi";

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Dummy price from navigation
  const dummyPrice = location.state?.dummyPrice;

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    }

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        image: product.image,
        price: parseFloat(dummyPrice),
        quantity,
      })
    );
  };

  if (!product) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded hover:bg-orange-200 transition mb-6"
      >
        <FiArrowLeft />
        Back
      </button>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Product image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-1/2 rounded shadow"
        />

        {/* Product info */}
        <div className="flex-1">
          {/* Title */}
          <h2 className="text-3xl font-bold text-orange-600 mb-2">
            {product.name}
          </h2>

          {/* Ingredients under title */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              Ingredients:
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {product.ingredients?.map((ing, index) => (
                <li key={index}>{ing}</li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <p className="text-xl font-semibold text-gray-800 mb-4">
            Price: ${dummyPrice}
          </p>

          {/* Quantity controls */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              <FiMinus />
            </button>
            <span className="text-lg font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              <FiPlus />
            </button>
          </div>

          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            className="px-6 py-3 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
