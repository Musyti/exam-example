from fastapi import APIRouter, Query
from typing import Literal
from db import getConnection


router = APIRouter(prefix="/api/products", tags=["products"])

# Получить список всех продуктов
@router.get("/")
async def get_products(field: Literal["name", "price"]=Query("name"), 
                       order: Literal["asc", "desc"]=Query("asc")):
    conn = getConnection()
    try:
        cursor = conn.cursor(as_dict=True)
        cursor.execute(f"""
            SELECT p.image, p.name, category.name as 'category', p.price,
            p.description, producer.name as 'producer', supplier.name as 'supplier', 
            units.value, p.amount, p.discount
            FROM Products p
            JOIN units on units.id = p.unit_id
            JOIN supplier on supplier.id = p.supplier_id
            JOIN producer on producer.id = p.producer_id
            JOIN category on category.id = p.category_id
            order by {field} {order}""")
        return cursor.fetchall()
    finally:
        conn.close()