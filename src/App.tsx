/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import './i18n';
import { MainLayout } from './components/MainLayout';
import { ToastProvider } from './contexts/ToastContext';

import { BrowserRouter } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <MainLayout />
      </ToastProvider>
    </BrowserRouter>
  );
}
