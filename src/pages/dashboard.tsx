import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import "../index.css";
import { supabase } from "../pages/supabaseClient";
import { initialMockComments } from "./mock";

export interface Usercomment {
  id?: string;
  usuario: string;
  comentario: string;
  rating: number;
  sentiment: "Positivo" | "Neutro" | "Negativo";
  produto?: string;
  empresa: string;
  created_at?: string;
}

export default function Dashboard() {
  const [comments, setComments] = useState<Usercomment[]>(initialMockComments);
  const [input, setInput] = useState<string>("");
  const [empresaSelecionada, setEmpresaSelecionada] = useState<string>("Todas");
  const [searchResults, setSearchResults] = useState<Usercomment[] | null>(
    null
  );
  const [usuarioLogado, setUsuarioLogado] = useState<boolean>(false);

  useEffect(() => {
    const verificarLogin = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUsuarioLogado(!!user);
    };

    verificarLogin();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUsuarioLogado(!!session?.user);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const empresas = Array.from(new Set(comments.map((c) => c.empresa)));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const filtradosPorEmpresa = comments.filter(
      (c) => empresaSelecionada === "Todas" || c.empresa === empresaSelecionada
    );

    const resultados = filtradosPorEmpresa.filter((c) =>
      c.comentario.toLowerCase().includes(input.toLowerCase())
    );

    setSearchResults(resultados);
  };

  const handleClearSearch = () => {
    setInput("");
    setSearchResults(null);
  };

  const handleDelete = (id?: string) => {
    if (!id) return;
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const comentariosFiltrados = comments.filter(
    (c) => empresaSelecionada === "Todas" || c.empresa === empresaSelecionada
  );

  const comentariosExibidos = searchResults ?? comentariosFiltrados;

  const pos = comentariosExibidos.filter(
    (c) => c.sentiment === "Positivo"
  ).length;
  const neu = comentariosExibidos.filter(
    (c) => c.sentiment === "Neutro"
  ).length;
  const neg = comentariosExibidos.filter(
    (c) => c.sentiment === "Negativo"
  ).length;

  const dataChart = [
    { name: "Positivo", value: pos },
    { name: "Neutro", value: neu },
    { name: "Negativo", value: neg },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  if (!usuarioLogado) {
    return (
      <div className="learn">
        <h2>Área restrita</h2>
        <p>Você precisa estar logado para visualizar os comentários.</p>
        <Link to="/login" className="btn">
          Fazer login
        </Link>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2>Comentários</h2>

      <label>
        Filtrar por empresa:
        <div>
          <select
            value={empresaSelecionada}
            onChange={(e) => {
              setEmpresaSelecionada(e.target.value);
              setSearchResults(null);
            }}
            className="select-empresa"
          >
            <option value="Todas">Todas</option>
            {empresas.map((empresa) => (
              <option key={empresa} value={empresa}>
                {empresa}
              </option>
            ))}
          </select>
        </div>
      </label>

      {/* Campo de busca */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Pesquisar comentários..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn">
          Buscar
        </button>
        <button
          type="button"
          className="btn btn-clear"
          onClick={handleClearSearch}
          style={{ marginLeft: "8px" }}
        >
          Limpar
        </button>
      </form>

      <h3>Comentários Recebidos</h3>
      <table className="comments-table">
        <thead>
          <tr>
            <th>Usuário</th>
            <th>Comentário</th>
            <th>Avaliação</th>
            <th>Produto</th>
            <th>Empresa</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {comentariosExibidos.map((c, i) => (
            <tr key={c.id || i}>
              <td>{c.usuario}</td>
              <td>{c.comentario}</td>
              <td>{c.rating} ⭐</td>
              <td>{c.produto}</td>
              <td>{c.empresa}</td>
              <td>{new Date(c.created_at || "").toLocaleDateString()}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(c.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Análise de Sentimentos</h3>
      <div className="pie-chart">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={dataChart}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {dataChart.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
