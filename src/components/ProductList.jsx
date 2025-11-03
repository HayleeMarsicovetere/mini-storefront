//fetches API and shows products/map created in product card format
'use client';
import {useEffect, useState} from 'react';
import ProductCard from './ProductCard';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
        async function fetchProducts(){
            try{
                const res = await fetch ('/api/products');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error ('Error fetching products within Product List', error);
            }
        }
        fetchProducts();
    }, []);
    
    return(
        <div>
            <h2>Product List</h2>
            <div className='product-list'>
                {products.map((p) => (
                    <ProductCard 
                    key= {p.id}
                    name= {p.name}
                    price= {p.price}
                    ></ProductCard>
                ))}
            </div>
        </div>
    );
}