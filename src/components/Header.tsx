import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../pages/supabaseClient";
import Mascot from "./Mascot";

export default function Header() {
  const [nomeUsuario, setNomeUsuario] = useState<string | null>(null);

  useEffect(() => {
    const carregarUsuario = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const nome =
          user.user_metadata?.nome ||
          user.user_metadata?.full_name ||
          user.email;
        setNomeUsuario(nome);
      }
    };

    carregarUsuario();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const user = session?.user;
        if (user) {
          const nome =
            user.user_metadata?.nome ||
            user.user_metadata?.full_name ||
            user.email;
          setNomeUsuario(nome);
        } else {
          setNomeUsuario(null);
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setNomeUsuario(null);
    } catch (err) {
      console.error("Erro ao fazer logout:", err);
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <Mascot size={40} />
        <span>ComentAí</span>
      </div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/plans">Planos</Link>
        <Link to="/learn">Técnicas de venda</Link>
        <Link to="/dashboard">Comentários</Link>

        {nomeUsuario ? (
          <>
            <span className="user-info">
              Ola, <strong className="usermenu">{nomeUsuario}</strong> 👋
            </span>
            <button onClick={handleLogout} className="btn logout-btn">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}
