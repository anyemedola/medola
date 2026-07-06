import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingRoute, ChatRoute, WorkspaceRoute } from './router';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingRoute />} />
        <Route path="/chat" element={<ChatRoute />} />
        <Route path="/trip/:tripId" element={<WorkspaceRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
