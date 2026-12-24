import { useState, useEffect } from 'react';
import '../components/ProductCard.css'
import defaultImage from '../assets/picture.png'

export default function ProductCard({ product }) {
    const {
        name,
        description,
        price,
        category,
        producer,
        supplier,
        unit,
        discount,
        amount,
        image
    } = product;
    const [imageFailed, setImageFailed] = useState(false)
    const imageUrl = image ? `/api/images/${image}` : null
    const src = !imageUrl || imageFailed ? defaultImage : imageUrl

    useEffect(() => {
        setImageFailed(false)
    }, [imageUrl])

    const handleError = (e) => {
        if (e.currentTarget.src === new URL(defaultImage, window.location.href).href) {
            e.currentTarget.onError = null
            return
        }
        setImageFailed(true)
    }

    const finalPrice = Number(discount) ? Number(price) * (1 - Number(discount) / 100) : null

    return (
        <div className={`product-card ${discount > 15 ? "discount" : ""} ${amount <= 0 ? "notEnough" : ""}`}>
            <div className="product-image">
                <img src={src} alt={name} onError={handleError}/>
            </div>
            <div className="product-details">
                <p style={{fontWeight: 'bold' }}>{category}|{name}</p>
                <p>Описание товара: {description}</p>
                <p>Производитель: {producer}</p>
                <p>Поставщик: {supplier}</p>
                {finalPrice ? 
                <>
                <span>Цена: 
                    <span className='row-price'> {price}</span>
                    <span> {finalPrice}</span>
                    </span>                
                </> :
                <p>Цена: {price}</p>
                }
                <p>Единица измерения: {unit}</p>
                <p>Количество на складе: {amount}</p>

            </div>
            <div className="product-discount">
                {discount > 0 ?
                <>
                <label>Действующая скидка</label>
                <p>{discount}%</p>
                </> :
                <label>Действующей скидки нет</label>
                }
            </div>
        </div>
    );
}