import type { Socket } from "socket.io-client";

interface EraserState {
    mouseDown: boolean;
    lineWidth: number;
    startX: number;
    startY: number;
}

export class EraserTool {
    static mouseDown(e: MouseEvent, ctx: CanvasRenderingContext2D, state: EraserState) {
        state.mouseDown = true;
        state.startX = e.offsetX;
        state.startY = e.offsetY;

        ctx.beginPath();
        ctx.moveTo(state.startX, state.startY);
    }

    static mouseMove(e: MouseEvent, ctx: CanvasRenderingContext2D, state: EraserState, socket?: Socket | null) {
        if (!state.mouseDown) return;

        const x = e.offsetX;
        const y = e.offsetY;

        this.draw(ctx, { prevX: state.startX, prevY: state.startY, x, y, lineWidth: state.lineWidth });

        socket?.emit("paint", {
            tool: "eraser",
            prevX: state.startX,
            prevY: state.startY,
            x,
            y,
            lineWidth: state.lineWidth,
        });

        state.startX = x;
        state.startY = y;
    }

    static mouseUp(e: MouseEvent, ctx: CanvasRenderingContext2D, state: EraserState) {
        state.mouseDown = false;
        ctx.closePath();
    }

    static draw(ctx: CanvasRenderingContext2D, { prevX, prevY, x, y, lineWidth }: { prevX: number; prevY: number; x: number; y: number; lineWidth: number }) {
        ctx.strokeStyle = "white";
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }
}
