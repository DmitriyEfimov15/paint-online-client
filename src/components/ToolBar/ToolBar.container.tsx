import { useAppDispatch } from "@/core/hooks/reduxHooks";
import ToolBarComponent from "./ToolBar.component";
import type { ToolType } from "@/core/types/tool";
import { setCurrentColor, setToolAction } from "./toolSlice";
import { useCanvasContext } from "@/core/utils/context/CanvasContext";

const ToolBarContainer = () => {
    const dispatch = useAppDispatch();
    const { undo, redo, save, canvasRef } = useCanvasContext();

    const setCurrentTool = (tool: ToolType) => {
        dispatch(setToolAction(tool));
    };

    const setColor = (color: string) => {
        dispatch(setCurrentColor(color));
    };

    const handleSave = () => {
        if (canvasRef.current) save(canvasRef.current)
    }

    return (
        <ToolBarComponent
            setCurrentTool={setCurrentTool}
            setColor={setColor}
            undo={undo}
            redo={redo}
            handleSave={handleSave}
        />
    );
};

export default ToolBarContainer;
