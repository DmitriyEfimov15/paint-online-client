import type { FC } from "react";
import styles from "./styles.module.scss";
import type { SettingsBarComponentProps } from "./types";

const SettingsBarComponent: FC<SettingsBarComponentProps> = ({
    lineWidth,
    strokeWidth,
    strokeColor,
    setLineWidth,
    setStrokeWidth,
    setStrokeColor,
}) => {
    return (
        <div className={styles.settingsbar}>
            <div>
                <label htmlFor="line-width">Толщина линии</label>
                <input
                    value={lineWidth}
                    onChange={(e) => setLineWidth(Number(e.target.value))}
                    id="line-width"
                    style={{ marginLeft: 10 }}
                    type="number"
                    max={50}
                    min={1}
                />
            </div>

            <div>
                <label htmlFor="stroke-width">Толщина обводки</label>
                <input
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(Number(e.target.value))}
                    id="stroke-width"
                    style={{ marginLeft: 10 }}
                    type="number"
                    max={50}
                    min={1}
                />
            </div>

            <div>
                <label htmlFor="stroke-color">Цвет обводки</label>
                <input
                    value={strokeColor}
                    onChange={(e) => setStrokeColor(e.target.value)}
                    id="stroke-color"
                    style={{ marginLeft: 10 }}
                    type="color"
                />
            </div>
        </div>
    );
};

export default SettingsBarComponent;
