import './ProductCard.css'

function ProductCard(props) {

    return(
        <div className="product-card">
            <h2>{props.title}</h2>
            <span>Price: ${props.price}USD</span>
            <button>Comprar</button>
        </div>
    )
}

export default ProductCard