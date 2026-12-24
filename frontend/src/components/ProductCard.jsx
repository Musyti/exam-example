import '../components/ProductCard.css'
import defaultImage from 'src/assets/picture.png'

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

    const imageUrl = image ? `/api/images/${image}` : null

    return (
        <div className="product-card">
            <div className="product-image">
                {imageUrl ? 
                <img src={imageUrl} alt={name} /> :
                <img src={defaultImage} alt="Hi" />
            }
            </div>
            <div className="product-details">
                <p style={{fontWeight: 'bold' }}>{category}|{name}</p>
                <p>Описание товара: {description}</p>
                <p>Производитель: {producer}</p>
                <p>Поставщик: {supplier}</p>
                <p>Цена: {price}</p>
                <p>Единица измерения: {unit}</p>
                <p>Количество на складе: {amount}</p>

            </div>
            <div className="product-discount">
                <label>Действующая скидка</label>
                {discount > 0 && <p>{discount}%</p>}
            </div>
        </div>
    );
}