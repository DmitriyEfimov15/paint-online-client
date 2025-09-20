import type { Socket } from "socket.io-client";

interface CircleState {
    mouseDown: boolean;
    color: string;
    strokeColor: string;
    strokeWidth: number;
    startX: number;
    startY: number;
}

export class CircleTool {
    static mouseDown(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: CircleState
    ) {
        state.mouseDown = true;
        state.startX = e.offsetX;
        state.startY = e.offsetY;
    }

    static mouseMove(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: CircleState,
        socket?: Socket | null
    ) {
        if (!state.mouseDown) return;

        const x = e.offsetX;
        const y = e.offsetY;

        const r = Math.sqrt((x - state.startX) ** 2 + (y - state.startY) ** 2);

        this.draw(ctx, {
            x: state.startX,
            y: state.startY,
            r,
            fill: state.color,
            stroke: state.strokeColor,
            lineWidth: state.strokeWidth,
        });

        socket?.emit("paint", {
            tool: "circle",
            x: state.startX,
            y: state.startY,
            r,
            fill: state.color,
            stroke: state.strokeColor,
            lineWidth: state.strokeWidth,
        });
    }

    static mouseUp(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: CircleState
    ) {
        state.mouseDown = false;
    }

    static draw(
        ctx: CanvasRenderingContext2D,
        {
            x,
            y,
            r,
            fill,
            stroke,
            lineWidth,
        }: {
            x: number;
            y: number;
            r: number;
            fill: string;
            stroke: string;
            lineWidth: number;
        }
    ) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.fill();
        ctx.stroke();
    }
}
