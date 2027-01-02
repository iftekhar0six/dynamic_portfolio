import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FluentProvider, webDarkTheme } from '@fluentui/react-components';
import App from './App.tsx';
import './index.css';

const portfolioTheme = {
  ...webDarkTheme,
  colorBrandBackground: '#F5C842',
  colorBrandBackgroundHover: '#E7B82F',
  colorBrandBackgroundPressed: '#D4A51F',
  colorBrandForeground1: '#0B0B0B',
  colorBrandForeground2: '#0B0B0B',
  colorNeutralForeground1: '#F5F5F0',
  colorNeutralForeground2: '#AAA9A2',
  colorNeutralBackground1: '#0B0B0B',
  colorNeutralBackground2: '#141414',
  colorNeutralStroke1: '#343430',
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FluentProvider theme={portfolioTheme} style={{ minHeight: '100vh', backgroundColor: '#0B0B0B' }}>
      <App />
    </FluentProvider>
  </StrictMode>
);
