import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import '@mantine/core/styles.css';

import { createTheme, MantineProvider } from '@mantine/core';
import ItemsProvider from "./contexts/ItemsProvider";

const theme = createTheme({
  colors: {
    mist: ["#bcc9e3", "#c3cee6", "#c9d4e9", "#d0d9ec", "#d6deee", "#dde4f1", "#e4e9f4", "#ebeff7", "#f1f4fa", "#f8fafc"],
    mint: ["#c7ffe5", "#cdffe8", "#d3ffea", "#d9ffed", "#deffef", "#e4fff2", "#e9fff5", "#effff7", "#f4fffa", "#fafffc"]
  },
  primaryColor: 'pink'
})


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MantineProvider theme={theme}>
      <ItemsProvider>
        <App />
      </ItemsProvider>
    </MantineProvider>
  </React.StrictMode>
);
