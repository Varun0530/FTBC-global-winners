import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from './components/theme-provider';
import { AuthProvider } from './contexts/auth-context';
import { RewardsProvider } from './features/rewards/hooks/use-rewards';
import { CoinsProvider } from './features/coins/hooks/use-coins';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RewardsProvider>
          <CoinsProvider>
            <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
              <App />
            </ThemeProvider>
          </CoinsProvider>
        </RewardsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
