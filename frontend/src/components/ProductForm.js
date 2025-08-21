import React, { useState } from "react";
export default function ProductForm({ onCreated }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    price: Number(price)
                })
            });

            const data = await res.json();
            setName('');
            setPrice('');

            onCreated && onCreated(data);
        } catch (error) {
            console.error('Error creating product', error);
        }
    };

    return (
        <form onSubmit={submit}>
            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
            <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} min="0" required />
            <button type="submit">Create</button>
        </form>
    )
}