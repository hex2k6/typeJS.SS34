import { createSlice } from '@reduxjs/toolkit';
const initialState = [
    { id: 1, name: "Pizza", price: 10, description: "Delicious pizza", image: "pizza.jpg" },
    { id: 2, name: "Burger", price: 8, description: "Tasty burger", image: "burger.jpg" },
    { id: 3, name: "Sushi", price: 15, description: "Fresh sushi", image: "sushi.jpg" },
];

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {}
});

export const productsReducer = productsSlice.reducer;