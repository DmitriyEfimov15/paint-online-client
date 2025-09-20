import { useEffect, useState, type FC } from "react";
import CanvasComponent from "./Canvas.component";
import { useCanvasContext } from "@/core/utils/context/CanvasContext";
import { useForm } from "antd/es/form/Form";
import type {
    ConnectionModalFormInstanseI,
    UsernameModalFormInstanseI,
} from "./types";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch } from "@/core/hooks/reduxHooks";
import { setRoomIdAction, setUserNameAction } from "./canvasSlice";

const CanvasContainer: FC = () => {
    const { canvasRef } = useCanvasContext();
    const [isModalUserNameOpen, setIsModalUserNameOpen] =
        useState<boolean>(true);
    const [isModalConnectOpen, setIsModalConnectOpen] =
        useState<boolean>(false);
    const [formName] = useForm<UsernameModalFormInstanseI>();
    const [formConnection] = useForm<ConnectionModalFormInstanseI>();
    const { roomId } = useParams();
    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const handleSetUserName = async () => {
        await formName.validateFields();
        const values = formName.getFieldsValue();
        dispatch(setUserNameAction(values.name));
        handleCloseUsernameModal();
    };

    const handleConnect = async () => {
        await formConnection.validateFields();
        const values = formConnection.getFieldsValue();
        await navigate(`/room/${values.link}`);
        handleCloseConnectionModal();
    };

    const handleOpenConnectionModal = () => {
        setIsModalConnectOpen(true);
    };

    const handleCloseConnectionModal = () => {
        setIsModalConnectOpen(false);
        formConnection.resetFields();
    };

    const handleCloseUsernameModal = () => {
        setIsModalUserNameOpen(false);
    };

    useEffect(() => {
        if (roomId) dispatch(setRoomIdAction(roomId));
    }, [roomId]);

    return (
        <CanvasComponent
            canvasRef={canvasRef}
            id="canvas"
            handleCloseUsernameModal={handleCloseUsernameModal}
            handleSetUserName={handleSetUserName}
            isModalUserNameOpen={isModalUserNameOpen}
            formName={formName}
            isModalConnectOpen={isModalConnectOpen}
            formConnection={formConnection}
            roomId={roomId}
            handleOpenConnectionModal={handleOpenConnectionModal}
            handleConnect={handleConnect}
            handleCloseConnectionModal={handleCloseConnectionModal}
        />
    );
};

export default CanvasContainer;
