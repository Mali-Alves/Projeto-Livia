export default function Empresas() {
  const empresas = [
    {
      nome: "Loja z",
      nota: 8.2,
      reclamacoes: 120,
      resolvidas: 95,
      comentarios: [
        "Recebi meu produto com atraso, mas resolveram rápido.",
        "Atendimento excelente!",
        "Demoraram para responder, mas solucionaram meu problema.",
      ],
    },
    {
      nome: "Loja Y",
      nota: 5.4,
      reclamacoes: 300,
      resolvidas: 120,
      comentarios: [
        "Não consegui cancelar minha assinatura.",
        "Falta de suporte técnico.",
        "Demora no atendimento.",
      ],
    },
  ];

  return (
    <div className="lista-empresas">
      <h2>Reputação das Empresas</h2>
      {empresas.map((e, idx) => (
        <div key={idx} className="card">
          <h3>{e.nome}</h3>
          <p>Nota média: {e.nota}</p>
          <p>Reclamações: {e.reclamacoes}</p>
          <p>Resolvidas: {e.resolvidas}</p>
          <ul>
            {e.comentarios.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
