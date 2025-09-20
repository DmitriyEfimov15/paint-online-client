import { redo, saveCanvas, undo } from "@/components/ToolBar/toolSlice";
import { useAppDispatch, useAppSelector } from "./reduxHooks";
import { redoStackSelector, undoStackSelector } from "../store/selectors/tool.selector";
import { Socket } from "socket.io-client";

export function useCanvasHistory(ctx: CanvasRenderingContext2D | null, socket: Socket | null) {
  const dispatch = useAppDispatch();
  const redoStack = useAppSelector(redoStackSelector);
  const undoStack = useAppSelector(undoStackSelector);

  const restore = (dataURL: string, canvas: HTMLCanvasElement) => {
    if (!ctx) return;
    const img = new Image();
    img.src = dataURL;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
  };

  const sendCanvasUpdate = (type: "undo" | "redo" | "save", dataURL: string) => {
    if (!socket) return;
    socket.emit("canvas_action", { type, dataURL });
  };

  const save = (canvas: HTMLCanvasElement) => {
    const dataURL = canvas.toDataURL();
    dispatch(saveCanvas(dataURL));
    sendCanvasUpdate("save", dataURL);
  };

  const undoAction = (canvas: HTMLCanvasElement) => {
    if (undoStack.length === 0) return;

    const lastState = undoStack[undoStack.length - 1];
    if (lastState) {
      restore(lastState, canvas);
      dispatch(undo(canvas.toDataURL()));
      sendCanvasUpdate("undo", lastState);
    }
  };

  const redoAction = (canvas: HTMLCanvasElement) => {
    if (redoStack.length === 0) return;

    const nextState = redoStack[redoStack.length - 1];
    if (nextState) {
      restore(nextState, canvas);
      dispatch(redo(canvas.toDataURL()));
      sendCanvasUpdate("redo", nextState);
    }
  };

  return {
    save,
    undo: undoAction,
    redo: redoAction,
  };
}
