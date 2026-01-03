import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import './index.css';
import App from './App';
import { nvidiaTheme } from './theme/nvidiaTheme';
import { WorkflowProvider } from './context/WorkflowContext';
import reportWebVitals from './reportWebVitals';
import axios from 'axios';

// Set default base URL for API requests
// In development, this relies on the proxy (setupProxy.js) if REACT_APP_API_URL is not set.
// In production (Vercel), this variable MUST be set to the Render backend URL.
if (process.env.REACT_APP_API_URL) {
  axios.defaults.baseURL = process.env.REACT_APP_API_URL;
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <ThemeProvider theme={nvidiaTheme}>
      <CssBaseline />
      <WorkflowProvider>
        <App />
      </WorkflowProvider>
    </ThemeProvider>
  </React.StrictMode>
);

reportWebVitals();
