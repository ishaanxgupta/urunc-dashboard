import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { Overview } from "./pages/Overview";
import { Pipelines } from "./pages/Pipelines";
import { Settings } from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Overview />} />
          <Route path="pipelines" element={<Pipelines />} />
          <Route path="settings" element={<Settings />} />
          <Route path="analytics" element={<Overview />} /> {/* Placeholder to reuse Overview */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
