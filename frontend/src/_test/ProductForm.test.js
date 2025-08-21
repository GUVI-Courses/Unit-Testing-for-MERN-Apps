import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";

import ProductForm from "../components/ProductForm";

afterEach(() => jest.restoreAllMocks());

test('submits form and call onCreated', async () => {
    const fakeResult = { _id: '1', name: 'new product', price: 10 };

    jest.spyOn(global, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => fakeResult,
    })

    const onCreated = jest.fn();

    render(<ProductForm onCreated={onCreated} />);

    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'new product' } });
    fireEvent.change(screen.getByPlaceholderText('Price', { target: { value: '10' } }));

    fireEvent.click(screen.getByText('Create'));

    await waitFor(() => expect(onCreated).toHaveBeenCalledWith(fakeResult));

    expect(screen.getByPlaceholderText('Name').value).toBe('');
})