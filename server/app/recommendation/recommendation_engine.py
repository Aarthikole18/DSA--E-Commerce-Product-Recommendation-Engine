import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class RecommendationEngine:

    def __init__(self, csv_file):
        self.df = pd.read_csv(csv_file)

        self.df["content"] = (
            self.df["name"].astype(str)
            + " "
            + self.df["category"].astype(str)
            + " "
            + self.df["description"].astype(str)
        )

        self.vectorizer = TfidfVectorizer(stop_words="english")

        self.tfidf_matrix = self.vectorizer.fit_transform(
            self.df["content"]
        )

        self.similarity_matrix = cosine_similarity(
            self.tfidf_matrix
        )

    def get_recommendations(self, product_name, top_n=5):

        matches = self.df[
            self.df["name"].str.lower()
            == product_name.lower()
        ]

        if matches.empty:
            return []

        idx = matches.index[0]

        similarity_scores = list(
            enumerate(self.similarity_matrix[idx])
        )

        similarity_scores = sorted(
            similarity_scores,
            key=lambda x: x[1],
            reverse=True
        )

        similarity_scores = similarity_scores[1: top_n + 1]

        recommendations = []

        for i, score in similarity_scores:

            recommendations.append(
                {
                    "id": int(self.df.iloc[i]["id"]),
                    "name": self.df.iloc[i]["name"],
                    "category": self.df.iloc[i]["category"],
                    "price": float(self.df.iloc[i]["price"]),
                    "rating": float(self.df.iloc[i]["rating"]),
                    "similarity_score": round(
                        float(score),
                        3
                    )
                }
            )

        return recommendations