import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CanvasState {
    id: string | null;
    roomId: string | null;
    userName: string | null;
}

const initialState: CanvasState = {
    id: null,
    roomId: null,
    userName: null,
};

const canvasSlice = createSlice({
    name: "canvas",
    initialState,
    reducers: {
        setCanvasIdAction: (state, action: PayloadAction<string | null>) => {
            state.id = action.payload;
        },
        setRoomIdAction: (state, action: PayloadAction<string | null>) => {
            state.roomId = action.payload;
        },
        setUserNameAction: (state, action: PayloadAction<string | null>) => {
            state.userName = action.payload;
        },
    },
});

export const { setCanvasIdAction, setRoomIdAction, setUserNameAction } = canvasSlice.actions;

export default canvasSlice.reducer;
