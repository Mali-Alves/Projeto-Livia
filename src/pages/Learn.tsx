import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../pages/supabaseClient";

const topics = [
  {
    name: "Rapport",
    desc: "Construa conexão com o cliente",
    exemplos: [
      "Use o nome do cliente",
      "Espelhe a linguagem corporal",
      "Mostre empatia",
    ],
  },
  {
    name: "Storytelling",
    desc: "Conte histórias que vendem",
    exemplos: [
      "História de sucesso de outro cliente",
      "Narrativa com começo, meio e fim",
      "Use metáforas",
    ],
  },
  {
    name: "Gatilhos Mentais",
    desc: "São estímulos que aceleram a decisão de compra",
    exemplos: [
      "Escassez → Últimas 5 vagas disponíveis",
      "Urgência → Oferta válida só até hoje às 23h59",
      "Prova Social → Mais de 10.000 clientes satisfeitos",
      "Autoridade → Recomendado por especialistas do setor",
      "Reciprocidade → Baixe este e-book gratuito.",
    ],
  },
  {
    name: "Técnica AIDA",
    desc: "Para guiar desde a primeira impressão até a decisão de compra",
    exemplos: [
      "Título chamativo, promessa forte, dados impactantes",
      "Falar sobre a dor ou desejo do cliente",
      "Mostrar benefícios, diferenciais, prova social",
      "Chamada clara para a ação.",
    ],
  },
  {
    name: "Objeções em Vendas",
    desc: "São barreiras mentais que o cliente coloca",
    exemplos: [
      "Preço alto → Mostre valor",
      "Não tenho tempo → Mostre praticidade",
      "Preciso pensar → Traga urgência + reforço da garantia",
      "Não confio → Use prova social, depoimentos, cases",
    ],
  },
  {
    name: "Follow-Up",
    desc: "A maioria das vendas acontece depois da 5ª interação",
    exemplos: [
      "Dia 1: agradecimento e reforço da proposta",
      "Dia 3: envio de material relevante",
      "Dia 7: case de sucesso",
      "Dia 14: lembrete + reforço de urgência",
    ],
  },
];

export default function Learn() {
  const [expanded, setExpanded] = useState<string | null>(null);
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

  const handleEscolher = (nome: string) => {
    setExpanded((prev) => (prev === nome ? null : nome));
  };

  if (!usuarioLogado) {
    return (
      <div className="learn">
        <h2>Área restrita</h2>
        <p>Você precisa estar logado para acessar esse conteúdo.</p>
        <Link to="/login" className="btn">
          Fazer login
        </Link>
      </div>
    );
  }

  return (
    <div className="learn">
      <h2>Técnicas de Vendas</h2>
      <div className="topics">
        {topics.map((t) => {
          const isExpanded = expanded === t.name;
          return (
            <div
              key={t.name}
              className={`card ${isExpanded ? "expanded" : ""}`}
            >
              <h3>{t.name}</h3>
              <p>{t.desc}</p>
              <button className="btn" onClick={() => handleEscolher(t.name)}>
                {isExpanded ? "Ocultar" : "Exibir Mais"}
              </button>
              <ul
                className="exemplos"
                style={{ display: isExpanded ? "block" : "none" }}
              >
                {t.exemplos.map((ex, idx) => (
                  <li key={idx}>{ex}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
