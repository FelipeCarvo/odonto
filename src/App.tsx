import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Pacientes = lazy(() => import('./pages/Pacientes'));
const Agenda = lazy(() => import('./pages/Agenda'));
const Prontuario = lazy(() => import('./pages/Prontuario'));
const Financeiro = lazy(() => import('./pages/Financeiro'));
const Comunicacao = lazy(() => import('./pages/Comunicacao'));
const Relatorios = lazy(() => import('./pages/Relatorios'));
const Configuracoes = lazy(() => import('./pages/Configuracoes'));

function LoadingPage() {
  return (
    <div className="flex items-center justify-center h-[50vh]">
      <div className="text-sm text-gray-500">Carregando...</div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="pacientes" element={<Pacientes />} />
            <Route path="agenda" element={<Agenda />} />
            <Route path="prontuario" element={<Prontuario />} />
            <Route path="financeiro" element={<Financeiro />} />
            <Route path="comunicacao" element={<Comunicacao />} />
            <Route path="relatorios" element={<Relatorios />} />
            <Route path="configuracoes" element={<Configuracoes />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
