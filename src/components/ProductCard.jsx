//sets up the information seen in the product card/ each item's name, price and avaliable to add to cart
//disables button that adds to cart if item has stock of 0

'use client';
export default function ProductCard ({name, price, stock}) {
    const isOutofStock = stock === 0;

    return (
        <div className="product-card">
            <h3>{name}</h3>
            <p>Price: ${price}</p>
            <button disabled= {isOutofStock}>
                {isOutofStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
}
