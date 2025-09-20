import type { Socket } from "socket.io-client";

interface LineState {
    mouseDown: boolean;
    startX: number;
    startY: number;
    color: string;
    lineWidth: number;
    saved?: ImageData;
    canvas: HTMLCanvasElement;
}

export class LineTool {
    static mouseDown(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: LineState
    ) {
        state.mouseDown = true;
        state.startX = e.offsetX;
        state.startY = e.offsetY;
        state.saved = ctx.getImageData(
            0,
            0,
            state.canvas.width,
            state.canvas.height
        );
    }

    static mouseMove(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: LineState
    ) {
        if (!state.mouseDown) return;

        const x = e.offsetX;
        const y = e.offsetY;

        if (state.saved) {
            ctx.putImageData(state.saved, 0, 0);
        }

        // Рисуем линию только для визуального предпросмотра
        LineTool.draw(ctx, {
            startX: state.startX,
            startY: state.startY,
            x,
            y,
            color: state.color,
            lineWidth: state.lineWidth,
        });
    }

    static mouseUp(
        e: MouseEvent,
        ctx: CanvasRenderingContext2D,
        state: LineState,
        socket?: Socket | null
    ) {
        if (!state.mouseDown) return;
        state.mouseDown = false;

        const x = e.offsetX;
        const y = e.offsetY;

        // Рисуем окончательную линию
        LineTool.draw(ctx, {
            startX: state.startX,
            startY: state.startY,
            x,
            y,
            color: state.color,
            lineWidth: state.lineWidth,
        });

        // Отправляем данные в ws только после завершения рисования
        socket?.emit("paint", {
            tool: "line",
            startX: state.startX,
            startY: state.startY,
            x,
            y,
            color: state.color,
            lineWidth: state.lineWidth,
            preview: false,
        });
    }

    static draw(
        ctx: CanvasRenderingContext2D,
        {
            startX,
            startY,
            x,
            y,
            color,
            lineWidth,
        }: {
            startX: number;
            startY: number;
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
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }
}
