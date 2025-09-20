import { createContext, useContext } from "react";

interface CanvasContextI {
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    undo: () => void;
    redo: () => void;
    save: (canvas: HTMLCanvasElement) => void;
}

export const CanvasContext = createContext<CanvasContextI | null>(null);

export const useCanvasContext = () => {
    const ctx = useContext(CanvasContext);
    if (!ctx) throw new Error("CanvasContext is not provided");
    return ctx;
};
