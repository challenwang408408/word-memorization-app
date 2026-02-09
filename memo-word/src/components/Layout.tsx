import React from 'react';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary font-sans antialiased selection:bg-brand-ai/30">
      <div className="mx-auto max-w-md md:max-w-2xl min-h-screen flex flex-col">
        <Outlet />
      </div>
    </div>
  );
};
