import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { I18nProvider } from './i18n';
import InvoicePage from './pages/InvoicePage';

function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/invoice/demo" replace />} />
          <Route path="/invoice/:invoiceId" element={<InvoicePage />} />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  );
}

export default App;
