import { CanvasContextProvider } from "@/core/utils/context/CanvasContextProvider";
import CanvasContainer from "../components/Canvas/Canvas.container";
import SettingsBarContainer from "../components/SettingsBar/SettingsBar.container";
import ToolBarContainer from "../components/ToolBar/ToolBar.container";

const MainPage = () => {
    return (
        <CanvasContextProvider>
            <ToolBarContainer />
            <SettingsBarContainer />
            <CanvasContainer />
        </CanvasContextProvider>
    );
};

export default MainPage;
