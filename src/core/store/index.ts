import { combineReducers, configureStore } from "@reduxjs/toolkit";
import toolSliceReduser from "@/components/ToolBar/toolSlice";
import canvasSliceReducer from "@/components/Canvas/canvasSlice";

export const rootReducer = combineReducers({
    toolSliceReduser,
    canvasSliceReducer,
});

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer,
    });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];
