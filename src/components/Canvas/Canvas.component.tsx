import type { FC } from "react";
import styles from "./styles.module.scss";
import type {
    CanvasComponentProps,
    ConnectionModalFormInstanseI,
    UsernameModalFormInstanseI,
} from "./types";
import { Button, Flex, Form, Input, Modal, Typography } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";

const CanvasComponent: FC<CanvasComponentProps> = ({
    canvasRef,
    id,
    formName,
    isModalUserNameOpen,
    isModalConnectOpen,
    formConnection,
    roomId,
    handleSetUserName,
    handleConnect,
    handleOpenConnectionModal,
    handleCloseConnectionModal,
}) => {
    return (
        <div className={styles.container}>
            <Modal
                title="Подключение"
                open={isModalUserNameOpen}
                cancelButtonProps={{style: {display: 'none'}}}
                onOk={handleSetUserName}
            >
                <Form form={formName}>
                    <Form.Item<UsernameModalFormInstanseI>
                        name="name"
                        label="Ваше имя"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
            <canvas
                ref={canvasRef}
                width={600}
                height={400}
                className={styles.canvas}
                id={id}
            ></canvas>
            <Flex align="center" gap={20} className={styles.connect_block}>
                {roomId && (
                    <div>
                        <Typography.Text>
                            Текущая комната: {roomId}
                        </Typography.Text>
                    </div>
                )}
                <Button
                    shape="circle"
                    icon={<PlayCircleOutlined />}
                    type="primary"
                    size="large"
                    onClick={handleOpenConnectionModal}
                />
            </Flex>
            <Modal
                open={isModalConnectOpen}
                title="Подключение"
                onCancel={handleCloseConnectionModal}
                onOk={handleConnect}
            >
                <Form form={formConnection}>
                    <Form.Item<ConnectionModalFormInstanseI>
                        name="link"
                        label="Комната ддя подключения"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default CanvasComponent;
