import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { WEBSOCKET_SERVER } from "../utils/contants";
import { BrushTool } from "../utils/tools/brushTool";
import { CircleTool } from "../utils/tools/circleTool";
import { EraserTool } from "../utils/tools/eraserTool";
import { LineTool } from "../utils/tools/lineTool";
import { RectTool } from "../utils/tools/rectTool";

export const usePaintSocket = (
    roomId?: string | null,
    name?: string | null,
    ctx?: CanvasRenderingContext2D | null
) => {
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        if (!roomId || !name) return;

        const s = io(WEBSOCKET_SERVER, {
            query: { roomId, name },
        });

        setSocket(s);

        s.on("paint", (msg) => {
            if (!ctx) return;

            const { tool, ...data } = msg;

            switch (tool) {
                case "brush":
                    BrushTool.draw(ctx, data);
                    break;
                case "circle":
                    CircleTool.draw(ctx, data);
                    break;
                case "eraser":
                    EraserTool.draw(ctx, data);
                    break;
                case "line":
                    LineTool.draw(ctx, data);
                    break;
                case "rect":
                    RectTool.draw(ctx, data);
                    break;
                default:
                    break;
            }
        });

        s.on("canvas_update", ({ type, dataURL }) => {
            const canvas = document.querySelector("canvas");
            const ctx = canvas?.getContext("2d");
            if (!ctx || !canvas) return;

            const img = new Image();
            img.src = dataURL;
            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
        });

        return () => {
            s.disconnect();
        };
    }, [roomId, name]);

    return socket;
};
