import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { registerSW } from 'virtual:pwa-register';

import { seedDatabase } from '@/db/seed';
import { SKIP_WORD_SEED_ONCE_STORAGE_KEY } from '@/store/storageKeys';

import App from './App';
import './index.css';

async function bootstrap(): Promise<void> {
  const skipSeedOnce = localStorage.getItem(SKIP_WORD_SEED_ONCE_STORAGE_KEY) === '1';
  if (skipSeedOnce) {
    localStorage.removeItem(SKIP_WORD_SEED_ONCE_STORAGE_KEY);
  } else {
    try {
      await seedDatabase();
    } catch (error) {
      console.error('Database seed failed:', error);
    }
  }

  registerSW({ immediate: true });

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void bootstrap();
