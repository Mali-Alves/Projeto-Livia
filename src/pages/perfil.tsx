import { useEffect, useState } from "react";
import { supabase } from "../pages/supabaseClient";

function PerfilPage() {
  const [usuario, setUsuario] = useState<{
    nome: string;
    email: string;
  } | null>(null);
  useEffect(() => {
    const carregarUsuario = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (error) {
          console.error("Erro ao buscar usuário:", error.message);
          return;
        }

        const user = data?.user;

        if (user && typeof user.email === "string") {
          const nome = user.user_metadata?.nome || "Usuário sem nome";
          setUsuario({ nome, email: user.email });
        } else {
          console.warn("Usuário não possui email válido.");
        }
      } catch (err) {
        console.error("Erro inesperado ao carregar perfil:", err);
      }
    };

    carregarUsuario();
  }, []);

  if (!usuario) {
    return (
      <div className="perfil-page">
        <h2>Perfil</h2>
        <p>Você precisa estar logado para ver esta página.</p>
      </div>
    );
  }

  return (
    <div className="perfil-page">
      <h2>Perfil do Usuário</h2>
      <p>
        <strong>Nome:</strong> {usuario.nome}
      </p>
      <p>
        <strong>Email:</strong> {usuario.email}
      </p>
    </div>
  );
}

export default PerfilPage;
