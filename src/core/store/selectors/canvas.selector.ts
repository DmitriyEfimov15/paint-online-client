import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "..";

export const roomIdSelector = createSelector(
    (state: RootState) => state.canvasSliceReducer.roomId,
    (roomId) => roomId
);

export const userNameSelector = createSelector(
    (state: RootState) => state.canvasSliceReducer.userName,
    (userName) => userName
);
