import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "..";

export const colorSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.color,
    (color) => color
);

export const toolSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.tool,
    (tool) => tool
);

export const lineWidthSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.lineWidth,
    (lineWidth) => lineWidth
);

export const strokeWidthSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.strokeWidth,
    (strokeWidth) => strokeWidth,
);

export const strokeColorSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.strokeColor,
    (strokeColor) => strokeColor,
);

export const undoStackSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.undoStack,
    (undoStack) => undoStack,
);

export const redoStackSelector = createSelector(
    (state: RootState) => state.toolSliceReduser.redoStack,
    (redoStack) => redoStack,
);