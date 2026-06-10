import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Semana1 from "./pages/Semana1";
import Semana2 from "./pages/Semana2";
import CV from "./pages/CV";
import Repositorios from "./pages/Repositorios";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/semana/1" element={<Semana1 />} />
        <Route path="/semana/2" element={<Semana2 />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/repositorios" element={<Repositorios />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
