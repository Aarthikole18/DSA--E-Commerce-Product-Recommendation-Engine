import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.name}`}>
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:scale-105 hover:border-cyan-400 transition-all duration-300 shadow-xl p-6">

        <div className="flex justify-between items-center mb-4">
          <span className="bg-cyan-500 px-3 py-1 rounded-full text-xs font-semibold">
            {product.category}
          </span>

          <span className="text-yellow-400 font-semibold">
            ⭐ {product.rating}
          </span>
        </div>

        <h2 className="text-2xl font-bold mb-3">
          {product.name}
        </h2>

        <p className="text-3xl font-bold text-green-400 mb-5">
          ₹ {product.price}
        </p>

        <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-3 rounded-xl font-semibold hover:opacity-90">
          ✨ View AI Recommendations
        </button>

      </div>
    </Link>
  );
}