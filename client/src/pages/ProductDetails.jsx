import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function ProductDetails() {
  const { name } = useParams();

  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    API.get(`/recommend/${name}`)
      .then((res) => setRecommendations(res.data))
      .catch(console.error);
  }, [name]);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-3">
        AI Recommendations
      </h1>

      <p className="text-gray-400 mb-10">
        Based on TF-IDF Similarity Analysis
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {recommendations.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md p-6 rounded-xl"
          >
            <h2 className="font-bold text-xl mb-2">
              {item.name}
            </h2>

            <p>{item.category}</p>

            <div className="mt-4">
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full"
                  style={{
                    width: `${(item.similarity_score || 0) * 100}%`,
                  }}
                />
              </div>

              <p className="mt-2">
                Match Score:{" "}
                {((item.similarity_score || 0) * 100).toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}