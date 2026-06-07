import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");

useEffect(() => {
API.get("/products")
.then((res) => setProducts(res.data))
.catch(console.error);
}, []);

const categories = useMemo(() => {
return [
"All",
...new Set(products.map((p) => p.category)),
];
}, [products]);

const filteredProducts = products.filter((product) => {
const matchesSearch = product.name
.toLowerCase()
.includes(search.toLowerCase());


const matchesCategory =
  category === "All" ||
  product.category === category;

return matchesSearch && matchesCategory;

});

return ( <div className="min-h-screen text-white px-6 md:px-12 py-10">

  {/* Hero Section */}

  <div className="text-center mb-14">
    <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
      AI E-Commerce Intelligence Platform
    </h1>

    <p className="text-gray-400 text-lg">
      Smart Product Discovery & Recommendation Engine
    </p>
  </div>

  {/* Analytics Cards */}

  <div className="grid md:grid-cols-4 gap-6 mb-12">

    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 shadow-2xl border border-white/10">
      <h3 className="text-gray-400">Products</h3>
      <p className="text-4xl font-bold mt-2">
        {products.length}
      </p>
    </div>

    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 shadow-2xl border border-white/10">
      <h3 className="text-gray-400">Categories</h3>
      <p className="text-4xl font-bold mt-2">
        {categories.length - 1}
      </p>
    </div>

    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 shadow-2xl border border-white/10">
      <h3 className="text-gray-400">Recommendation Engine</h3>
      <p className="text-2xl font-bold mt-2 text-cyan-400">
        TF-IDF
      </p>
    </div>

    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 shadow-2xl border border-white/10">
      <h3 className="text-gray-400">AI Status</h3>
      <p className="text-2xl font-bold mt-2 text-green-400">
        Active
      </p>
    </div>

  </div>

  {/* Search & Filter */}

  <div className="flex flex-col md:flex-row gap-4 mb-10">

    <input
      type="text"
      placeholder="Search Products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="flex-1 p-4 rounded-2xl bg-white text-black outline-none"
    />

    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="p-4 rounded-2xl text-black"
    >
      {categories.map((cat) => (
        <option key={cat}>{cat}</option>
      ))}
    </select>

  </div>

  {/* Trending Products */}

  <div className="mb-12">

    <h2 className="text-3xl font-bold mb-6">
      🔥 Trending Products
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

      {products.slice(0, 3).map((product) => (

        <div
          key={product.product_id}
          className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-6 shadow-xl"
        >
          <h3 className="text-2xl font-bold">
            {product.name}
          </h3>

          <p className="opacity-80 mt-2">
            {product.category}
          </p>

          <p className="text-3xl font-bold mt-4">
            ₹ {product.price}
          </p>

          <p className="mt-2">
            ⭐ {product.rating}
          </p>

        </div>

      ))}

    </div>

  </div>

  {/* Product Catalog */}

  <h2 className="text-3xl font-bold mb-6">
    🛍 Product Catalog
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    {filteredProducts.map((product) => (

      <ProductCard
        key={product.product_id}
        product={product}
      />

    ))}

  </div>

</div>
);
}
