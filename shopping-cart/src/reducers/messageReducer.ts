import { createSlice, PayloadAction } from "@reduxjs/toolkit";
const messageReducer = createSlice({
    name: "message",
    initialState: "",
    reducers: {
        setMessage: (state, action: PayloadAction<string>) => action.payload,
        clearMessage: () => ""
    }
});
export const { setMessage, clearMessage } = messageReducer.actions;
export default messageReducer.reducer;