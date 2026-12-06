import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { store } from './app/store';
import App from './components/App';
import './styles.css';
const theme=createTheme({palette:{primary:{main:'#6263d8'},background:{default:'#f5f7fb'}},typography:{fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'},shape:{borderRadius:10},components:{MuiButton:{styleOverrides:{root:{textTransform:'none',fontWeight:650,borderRadius:9,boxShadow:'none'}}},MuiTextField:{defaultProps:{variant:'outlined'}}}});
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><Provider store={store}><ThemeProvider theme={theme}><CssBaseline/><App/></ThemeProvider></Provider></React.StrictMode>);
