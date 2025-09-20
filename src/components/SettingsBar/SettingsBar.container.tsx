import { useAppDispatch, useAppSelector } from "@/core/hooks/reduxHooks";
import SettingsBarComponent from "./SettingsBar.component";
import {
    lineWidthSelector,
    strokeColorSelector,
    strokeWidthSelector,
} from "@/core/store/selectors/tool.selector";
import {
    setCurrentLineWidth,
    setCurrentStrokeColor,
    setCurrentStrokeWidth,
} from "../ToolBar/toolSlice";

const SettingsBarContainer = () => {
    const dispatch = useAppDispatch();
    const lineWidth = useAppSelector(lineWidthSelector);
    const strokeWidth = useAppSelector(strokeWidthSelector);
    const strokeColor = useAppSelector(strokeColorSelector);

    const setLineWidth = (value: number) => {
        dispatch(setCurrentLineWidth(value));
    };

    const setStrokeWidth = (value: number) => {
        dispatch(setCurrentStrokeWidth(value));
    };

    const setStrokeColor = (value: string) => {
        dispatch(setCurrentStrokeColor(value));
    };
    return (
        <SettingsBarComponent
            lineWidth={lineWidth}
            strokeWidth={strokeWidth}
            strokeColor={strokeColor}
            setStrokeColor={setStrokeColor}
            setLineWidth={setLineWidth}
            setStrokeWidth={setStrokeWidth}
        />
    );
};

export default SettingsBarContainer;
