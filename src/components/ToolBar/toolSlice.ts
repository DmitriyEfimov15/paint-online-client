import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ToolSliceInitialStateI } from "./types";
import type { ToolType } from "@/core/types/tool";

const initialState: ToolSliceInitialStateI = {
    tool: "brush",
    color: "#000",
    lineWidth: 1,
    strokeColor: "#000",
    strokeWidth: 1,
    undoStack: [],
    redoStack: [],
};

export const toolSlice = createSlice({
    name: "toolSlice",
    initialState,
    reducers: {
        setToolAction: (state, action: PayloadAction<ToolType>) => {
            state.tool = action.payload;
        },
        setCurrentColor: (state, action: PayloadAction<string>) => {
            state.color = action.payload;
        },
        setCurrentLineWidth: (state, action: PayloadAction<number>) => {
            state.lineWidth = action.payload;
        },
        setCurrentStrokeWidth: (state, action: PayloadAction<number>) => {
            state.strokeWidth = action.payload;
        },
        setCurrentStrokeColor: (state, action: PayloadAction<string>) => {
            state.strokeColor = action.payload;
        },
        saveCanvas: (state, action: PayloadAction<string>) => {
            state.undoStack.push(action.payload);
            state.redoStack = [];
        },
        undo: (state, action: PayloadAction<string>) => {
            if (state.undoStack.length === 0) return;
            const last = state.undoStack.pop()!;
            state.redoStack.push(action.payload);
        },
        redo: (state, action: PayloadAction<string>) => {
            if (state.redoStack.length === 0) return;
            const next = state.redoStack.pop()!;
            state.undoStack.push(action.payload);
        },
    },
});

export const {
    setToolAction,
    setCurrentColor,
    setCurrentLineWidth,
    setCurrentStrokeColor,
    setCurrentStrokeWidth,
    undo,
    redo,
    saveCanvas,
} = toolSlice.actions;

export default toolSlice.reducer;
