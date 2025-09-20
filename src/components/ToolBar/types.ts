import type { ToolType } from "@/core/types/tool";

export interface ToolSliceInitialStateI {
    tool: ToolType;
    color: string;
    lineWidth: number;
    strokeWidth: number;
    strokeColor: string;
    undoStack: string[];
    redoStack: string[];
}

export interface ToolBarComponentProps {
    setCurrentTool: (tool: ToolType) => void;
    setColor: (color: string) => void;
    undo: () => void;
    redo: () => void;
    handleSave: () => void;
}
