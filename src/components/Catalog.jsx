//used fetch/catch to load data every 5 seconds, update the map list and clean up the interval when unmounts
'use client';
import {useEffect, useState} from 'react';
import ProductList from './ProductList';
import CartSummary from './CartSummary';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import StatusMessage from './StatusMessage';

export default function Catalog() {
    //for website status: loading delays and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    //for loading updates to products
    const [products, setProducts] = useState([]);
    
    //filters for controlling inputs
    const [category, setCategory] = useState ('All');
    const [maxPrice, setMaxPrice] = useState ('');

    //cart qualities
    const [cart, setCart] = useState({});
    
    //updates for intial fetch and interval stock (with cleanup)
    useEffect(() => {
        let timer;
        const fetchOnce = async () => {
            try{
                setError('');
                const res = await fetch ('/api/products', {cache: no-store});
                const data = await res.json();
                setProducts(data);
            } catch (e){
                setError('Failed to load products');
            } finally{
                setLoading(false);
            }
        };
        fetchOnce();
        timer = setInterval(fetchOnce, 5000);

        return ()=> clearInterval(timer);
    }, []);
    // cart actions (decre and reset)
    const addToCart = (p) =>
        setCart (prev => {
            const next = {...prev};
            const qty = (next[p.id]?.qty ?? 0) + 1;
            next[p.id] = {product: p, qty};
            return next;
        });
    const decrement = (id) => setCart(prev => {
        if (!prev[id]) return prev;
        const next = {...prev};
        const q = next[id].qty - 1;
        if (q <= 0) delete next[id];
        else next[id] = {...next[id], qty: q };
        return next;
    });

    const resetCart = () => setCart({});

    //applying filters
    const filtered = products.filter(p =>{
        const catOK = category === 'All' || p.category === category;
        const priceOK = maxPrice === '' || p.price <= Number(maxPrice);
        return catOK && priceOK;
    });
    return (
        <div>
            <StatusMessage loading={loading} error={error} empty={!loading && !filtered.length}/>

            <div style= {{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16}}>
                <div>
                    <div style={{display: 'flex', gap: 12, marginBottom: 12}}>
                        <CategoryFilter value={category} onChange={setCategory}/>
                        <PriceFilter value= {maxPrice} onChange= {setMaxPrice}/>
                    </div>

                    <ProductList products= {filtered} onAdd={addToCart}/>
                </div>

                <CartSummary cart={cart} onDecrement={decrement} onReset={resetCart}/>
            </div>
        </div>
    );

}

