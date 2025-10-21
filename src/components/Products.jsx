import { useEffect, useState } from "react";
import Product from "./Product";

function Products() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://dummyjson.com/recipes");
        const data = await res.json();
        const recipes = data.recipes || [];
        setProducts(recipes);
        setFiltered(recipes);
      } catch (error) {
        console.error("Failed to fetch recipes", error);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const results = products.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter =
        filter === "All" ||
        (item.mealType && item.mealType.includes(filter));
      return matchesSearch && matchesFilter;
    });
    setFiltered(results);
  }, [search, filter, products]);


  const mealTypesSet = new Set();
  products.forEach((item) => {
    if (item.mealType && Array.isArray(item.mealType)) {
      item.mealType.forEach((mt) => {
        mealTypesSet.add(mt);
      });
    }
  });
  const mealTypes = ["All", ...Array.from(mealTypesSet)];

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-4xl font-bold text-orange-600 mb-6 text-center">
        Our Menu
      </h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full p-3 border border-gray-300 rounded"
      />

      {/* Filter buttons based on mealType */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {mealTypes.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded font-semibold transition ${
              filter === type
                ? "bg-orange-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-orange-100"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* filtered meals*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <Product key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No meals found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Products;
