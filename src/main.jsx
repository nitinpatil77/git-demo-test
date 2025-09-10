import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Initialize PWA elements for camera support
import { defineCustomElements } from '@ionic/pwa-elements/loader';
defineCustomElements(window);

createRoot(document.getElementById("root")).render(<App />);
