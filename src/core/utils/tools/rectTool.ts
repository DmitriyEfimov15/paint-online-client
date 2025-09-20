import type { Socket } from "socket.io-client";

interface RectState {
    mouseDown: boolean;
    startX: number;
    startY: number;
    width?: number;
    height?: number;
    color: string;
    strokeColor: string;
    strokeWidth: number;
}

export class RectTool {
    static mouseDown(e: MouseEvent, ctx: CanvasRenderingContext2D, state: RectState) {
        state.mouseDown = true;
        state.startX = e.offsetX;
        state.startY = e.offsetY;
    }

    static mouseMove(e: MouseEvent, ctx: CanvasRenderingContext2D, state: RectState, socket?: Socket | null) {
        if (!state.mouseDown) return;

        const x = e.offsetX;
        const y = e.offsetY;
        const width = x - state.startX;
        const height = y - state.startY;

        // Рисуем локально
        this.draw(ctx, {
            x: state.startX,
            y: state.startY,
            width,
            height,
            fill: state.color,
            stroke: state.strokeColor,
            lineWidth: state.strokeWidth,
        });

        // Отправка через сокет
        socket?.emit("paint", {
            tool: "rect",
            x: state.startX,
            y: state.startY,
            width,
            height,
            fill: state.color,
            stroke: state.strokeColor,
            lineWidth: state.strokeWidth,
        });
    }

    static mouseUp(e: MouseEvent, ctx: CanvasRenderingContext2D, state: RectState) {
        state.mouseDown = false;
    }

    static draw(
        ctx: CanvasRenderingContext2D,
        {
            x,
            y,
            width,
            height,
            fill,
            stroke,
            lineWidth,
        }: {
            x: number;
            y: number;
            width: number;
            height: number;
            fill: string;
            stroke: string;
            lineWidth: number;
        }
    ) {
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.fill();
        ctx.stroke();
    }
}
