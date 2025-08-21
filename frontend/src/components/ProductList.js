import React, { useEffect, useState } from 'react';

export default function ProductList({ refreshFlag }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchProducts();
    }, [refreshFlag]);

    const hadnleDelete = async (id) => {
        await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
        setProducts(prev => prev.filter(p => p._id !== id));
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <ul data-testid='product-list'>
                {products.map(p => (
                    <li key={p._id}>
                        <span>
                            <strong>{p.name}</strong> - ${p.price}
                        </span>
                        <button onClick={() => hadnleDelete(p._id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}