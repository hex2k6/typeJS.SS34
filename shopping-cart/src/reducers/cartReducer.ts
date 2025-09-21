import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const initialState: CartItem[] = [];

const cartReducer = createSlice({
  name: "cart",
  initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const item = state.find(item => item.id === action.payload.id);
            if (item) {
                item.quantity += action.payload.quantity;
            }
            else {
                state.push(action.payload);
            }
        },
        updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
            const item = state.find(item => item.id === action.payload.id);
            if (item) item.quantity = action.payload.quantity;
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            return state.filter(item => item.id !== action.payload);
        },
        clearCart: () => {
            return [];
        }
    }
});
export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartReducer.actions;
export default cartReducer.reducer;