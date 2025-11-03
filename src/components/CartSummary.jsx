//
'use client';
export default function CartSummary ({cart, onDecrement, onReset}){
    const items = Object.values(cart);
    const count = items.reduce((n, it) => n + it.qty, 0);
    const total = items.reduce((s, it) => s + it.qty * it.product.price, 0);

    return (
        <aside>
            <h2>Cart ({count})</h2>
            <ul>
                {items.map(({product, qty})=> (
                    <li key = {product.id}>
                        {product.name} x {qty} - ${(qty * product).toFixed(2)}
                        <button onClick ={()=> onDecrement(product.id)} style= {{marginLeft: 8}}>-</button>
                    </li>
                ))}
            </ul>
            <p><strong>Total: ${total.toFixed(2)}</strong></p>
            <button onClick={onReset} disabled={!items.length}>Clear Cart</button>
        </aside>
    );
}