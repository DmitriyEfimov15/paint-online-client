import type { FormInstance } from "antd";

export interface CanvasComponentProps {
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    id?: string
    isModalUserNameOpen: boolean
    isModalConnectOpen: boolean
    formName: FormInstance<UsernameModalFormInstanseI>
    formConnection: FormInstance<ConnectionModalFormInstanseI>
    roomId?: string
    handleCloseUsernameModal: () => void
    handleSetUserName: () => void
    handleConnect: () => void
    handleOpenConnectionModal: () => void
    handleCloseConnectionModal: () => void
}

export interface CanvasSliceInitialStateI {
    fillColor: string;
    strokeColor: string;
    lineWidth: number;
    mouseDown: boolean;
}

export interface UsernameModalFormInstanseI {
    name: string
}

export interface ConnectionModalFormInstanseI {
    link: string
}