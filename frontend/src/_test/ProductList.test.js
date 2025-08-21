import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";

import ProductList from "../components/ProductList";

const mockProducts = [
    { _id: '1', name: 'A', price: 10 },
    { _id: '2', name: 'B', price: 20 }
];

beforeEach(() => {
    jest.spyOn(global, 'fetch');
});

afterEach(() => {
    jest.restoreAllMocks();
});


test('renders products after fetch', async () => {
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
    })

    render(<ProductList />)

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
    const list = await waitFor(() => screen.getByTestId('product-list'));
    expect(list.children.length).toBe(2);
    expect(screen.getByText('A')).toBeInTheDocument();
});

test("deletes a product when delete clicked", async () => {
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts
    }).mockResolvedValueOnce({
        ok: true,
        status: 204
    });

    render(<ProductList />);

    await waitFor(() => screen.getByText('A'));

    const deleteButtons = screen.getAllByText('Delete');
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
        expect(screen.queryByText('A')).not.toBeInTheDocument();
        expect(screen.getByText('B')).toBeInTheDocument();
    })

});


test('loading indicator disappears after data is loaded', async () => {
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
    })

    render(<ProductList />);

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
    await waitFor(() => {
        expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();
    })
})