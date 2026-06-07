from fastapi import APIRouter
import pandas as pd

router = APIRouter()

@router.get("/products")
def get_products():
    df = pd.read_csv("data/products.csv")

    return df.to_dict(orient="records")