import type { FC } from "react";
import styles from "./styles.module.scss";
import { FaPaintBrush } from "react-icons/fa";
import { FaSquare } from "react-icons/fa6";
import { FaRegCircle } from "react-icons/fa";
import { CiEraser } from "react-icons/ci";
import { BsArrow90DegLeft } from "react-icons/bs";
import { BsArrow90DegRight } from "react-icons/bs";
import { FaRegSave } from "react-icons/fa";
import type { ToolBarComponentProps } from "./types";
import { BRUSH, CIRCLE, ERASER, LINE, RECT } from "@/core/constants/tools";
import { TbLine } from "react-icons/tb";

const ToolBarComponent: FC<ToolBarComponentProps> = ({
    setCurrentTool,
    setColor,
    undo,
    redo,
    handleSave,
}) => {
    return (
        <div className={styles.toolbar}>
            <div className={styles.edit__buttons}>
                <FaPaintBrush
                    className={styles.icon}
                    onClick={() => setCurrentTool(BRUSH)}
                />
                <FaSquare
                    className={styles.icon}
                    onClick={() => setCurrentTool(RECT)}
                />
                <TbLine
                    className={styles.icon}
                    onClick={() => setCurrentTool(LINE)}
                />
                <FaRegCircle
                    className={styles.icon}
                    onClick={() => setCurrentTool(CIRCLE)}
                />
                <CiEraser
                    className={styles.icon}
                    onClick={() => setCurrentTool(ERASER)}
                />
                <input
                    className={styles.input}
                    type="color"
                    onChange={(e) => setColor(e.target.value)}
                />
            </div>
            <div className={styles.action__buttons}>
                <BsArrow90DegLeft
                    onClick={() => undo()}
                    className={styles.icon}
                />
                <BsArrow90DegRight
                    onClick={() => redo()}
                    className={styles.icon}
                />
                <FaRegSave onClick={() => handleSave()} className={styles.icon} />
            </div>
        </div>
    );
};

export default ToolBarComponent;
