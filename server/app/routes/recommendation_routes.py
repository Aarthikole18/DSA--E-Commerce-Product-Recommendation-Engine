from fastapi import APIRouter
from app.recommendation.recommendation_engine import RecommendationEngine

router = APIRouter()

engine = RecommendationEngine(
    "data/products.csv"
)


@router.get("/recommend/{product_name}")
def recommend(product_name: str):

    return engine.get_recommendations(
        product_name
    )