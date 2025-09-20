import type { Socket } from "socket.io-client";

interface BrushState {
    mouseDown: boolean;
    color: string;
    lineWidth: number;
    startX: number;
    startY: number;
}

export class BrushTool {
    static mouseDown(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: BrushState
    ) {
        state.mouseDown = true;
        state.startX = e.offsetX;
        state.startY = e.offsetY;

        ctx.beginPath();
        ctx.moveTo(state.startX, state.startY);
    }

    static mouseMove(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: BrushState,
        socket?: Socket | null
    ) {
        if (!state.mouseDown) return;

        const prevX = state.startX;
        const prevY = state.startY;
        const x = e.offsetX;
        const y = e.offsetY;

        this.draw(ctx, {
            prevX,
            prevY,
            x,
            y,
            color: state.color,
            lineWidth: state.lineWidth,
        });

        socket?.emit("paint", {
            tool: "brush",
            prevX,
            prevY,
            x,
            y,
            color: state.color,
            lineWidth: state.lineWidth,
        });

        state.startX = x;
        state.startY = y;
    }

    static mouseUp(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: BrushState
    ) {
        state.mouseDown = false;
        ctx.closePath();
    }

    static draw(
        ctx: CanvasRenderingContext2D,
        {
            prevX,
            prevY,
            x,
            y,
            color,
            lineWidth,
        }: {
            prevX?: number;
            prevY?: number;
            x: number;
            y: number;
            color: string;
            lineWidth: number;
        }
    ) {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();
        if (prevX !== undefined && prevY !== undefined) {
            ctx.moveTo(prevX, prevY);
        } else {
            ctx.moveTo(x, y);
        }
        ctx.lineTo(x, y);
        ctx.stroke();
    }
}
