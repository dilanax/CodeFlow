import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ServicesPage } from './pages/ServicesPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/" element={<Navigate to="/services" replace />} />
        <Route path="*" element={<Navigate to="/services" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
