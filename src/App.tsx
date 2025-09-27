import { Route, Routes } from "react-router-dom";
import Header from "./components/Header"; // Certifique-se de importar o Header
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Login from "./pages/Login";
import Plans from "./pages/Plans";
import Dashboard from "./pages/dashboard";
import Empresas from "./pages/empresas";
import PerfilPage from "./pages/perfil";
import Cadastro from "./pages/register";
import Footer from "./pages/footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <Header />

      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Cadastro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/empresas" element={<Empresas />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
