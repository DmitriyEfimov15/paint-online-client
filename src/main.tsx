import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { setupStore } from "./core/store/index.ts";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

const store = setupStore();

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </Provider>
);
