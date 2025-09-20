import { type FC, useRef, useState, useEffect } from "react";
import { CanvasContext } from "./CanvasContext";
import { useCanvasHistory } from "@/core/hooks/useCanvasHistory";
import { useAppSelector } from "@/core/hooks/reduxHooks";
import {
    colorSelector,
    lineWidthSelector,
    strokeColorSelector,
    strokeWidthSelector,
    toolSelector,
} from "@/core/store/selectors/tool.selector";
import { useCanvasTool } from "@/core/hooks/useCanvasTool";
import {
    roomIdSelector,
    userNameSelector,
} from "@/core/store/selectors/canvas.selector";
import { usePaintSocket } from "@/core/hooks/usePaintSocket";

export const CanvasContextProvider: FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);

    const colorTool = useAppSelector(colorSelector);
    const currentTool = useAppSelector(toolSelector);
    const lineWidth = useAppSelector(lineWidthSelector);
    const strokeWidth = useAppSelector(strokeWidthSelector);
    const strokeColor = useAppSelector(strokeColorSelector);
    const roomId = useAppSelector(roomIdSelector);
    const userName = useAppSelector(userNameSelector);

    const socket = usePaintSocket(roomId, userName, ctx);

    useEffect(() => {
        if (canvasRef.current) {
            const context = canvasRef.current.getContext("2d");
            setCtx(context);
        }
    }, []);

    const { undo, redo, save } = useCanvasHistory(ctx, socket);

    useCanvasTool({
        tool: currentTool,
        color: colorTool,
        lineWidth,
        strokeColor,
        strokeWidth,
        canvasRef,
        socket,
    });

    const undoCanvas = () => {
        if (canvasRef.current) undo(canvasRef.current);
    };
    const redoCanvas = () => {
        if (canvasRef.current) redo(canvasRef.current);
    };

    return (
        <CanvasContext.Provider
            value={{ canvasRef, undo: undoCanvas, redo: redoCanvas, save }}
        >
            {children}
        </CanvasContext.Provider>
    );
};
