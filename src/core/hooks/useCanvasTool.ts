import { useRef, useEffect } from "react";
import { RectTool } from "../utils/tools/rectTool";
import { BrushTool } from "../utils/tools/brushTool";
import { LineTool } from "../utils/tools/lineTool";
import { EraserTool } from "../utils/tools/eraserTool";
import { CircleTool } from "../utils/tools/circleTool";
import type { ToolType } from "../types/tool";
import { saveCanvas } from "@/components/ToolBar/toolSlice";
import { useAppDispatch } from "./reduxHooks";
import type { Socket } from "socket.io-client";

const toolsMap: Record<string, any> = {
    brush: BrushTool,
    rect: RectTool,
    line: LineTool,
    eraser: EraserTool,
    circle: CircleTool,
};

interface UseCanvasToolProps {
    tool: ToolType;
    color: string;
    lineWidth: number;
    strokeWidth: number;
    strokeColor: string;
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    socket: Socket | null;
}

export const useCanvasTool = ({
    tool,
    color,
    lineWidth,
    strokeColor,
    strokeWidth,
    canvasRef,
    socket,
}: UseCanvasToolProps) => {
    const dispatch = useAppDispatch()
    const state = useRef({
        mouseDown: false,
        startX: 0,
        startY: 0,
        width: 0,
        height: 0,
        saved: null as string | null,
        color: "#000",
        lineWidth: 1,
        canvas: null as HTMLCanvasElement | null,
        strokeColor: "#000",
        strokeWidth: 1,
    }).current;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !socket) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // обновляем значения при каждом изменении
        state.color = color;
        state.lineWidth = lineWidth;
        state.canvas = canvas;
        state.lineWidth = lineWidth;
        state.strokeColor = strokeColor;
        state.strokeWidth = strokeWidth;

        const handleMouseDown = (e: MouseEvent) => {
            if (canvasRef.current) {
                dispatch(saveCanvas(canvasRef.current.toDataURL()));
            }
            toolsMap[tool].mouseDown(e, ctx, state);
        };
        const handleMouseMove = (e: MouseEvent) => {
            toolsMap[tool].mouseMove(e, ctx, state, socket);
        };
        const handleMouseUp = (e: MouseEvent) => {
            toolsMap[tool].mouseUp(e, ctx, state, socket);
        };

        canvas.addEventListener("mousedown", handleMouseDown);
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseup", handleMouseUp);

        return () => {
            canvas.removeEventListener("mousedown", handleMouseDown);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("mouseup", handleMouseUp);
        };
    }, [tool, color, lineWidth, strokeColor, strokeWidth, socket]);

    return { canvasRef };
};
