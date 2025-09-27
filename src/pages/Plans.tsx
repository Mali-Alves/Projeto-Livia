import { useState } from "react";

interface Plan {
  name: string;
  desc: string;
  price: string;
}

const plans: Plan[] = [
  { name: "Free", desc: "Teste básico", price: "Liberado apenas por 7 dias " },
  { name: "Explorador", desc: "Mais recursos", price: "R$20,00" },
  { name: "Visionário", desc: "Gráficos e relatórios", price: "R$40,00" },
  { name: "Estratégico", desc: "Tudo liberado", price: "R$80,00" },
];

export default function Plans() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cartao" | "pix" | null>(
    null
  );

  const handleAssinar = (plan: Plan) => {
    setSelectedPlan(plan);
    setPaymentMethod(null);
  };

  const handleConfirmar = () => {
    alert(
      `Pagamento via ${
        paymentMethod === "cartao" ? "Cartão de Crédito" : "Pix"
      } confirmado para o plano ${selectedPlan?.name}`
    );
    setSelectedPlan(null);
    setPaymentMethod(null);
  };

  const handleVoltar = () => {
    setSelectedPlan(null);
    setPaymentMethod(null);
  };

  const isFree = selectedPlan?.price === "R$0,00";

  return (
    <div className={!selectedPlan ? "plans" : "payment-wrapper"}>
      {!selectedPlan ? (
        plans.map((p) => (
          <div key={p.name} className="card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <strong>{p.price}</strong>
            <button className="btn" onClick={() => handleAssinar(p)}>
              Assinar
            </button>
          </div>
        ))
      ) : (
        <div className="payment">
          <h2>{isFree ? "Plano Ativado" : "Pagamento"}</h2>
          <p>
            Plano escolhido: <strong>{selectedPlan.name}</strong>
          </p>
          <p>Descrição: {selectedPlan.desc}</p>
          <p>
            Valor: <strong>{selectedPlan.price}</strong>
          </p>

          {!isFree && (
            <div className="payment-options">
              <h4>Escolha o método de pagamento:</h4>
              <div>
                <input
                  type="radio"
                  name="pagamento"
                  value="cartao"
                  checked={paymentMethod === "cartao"}
                  onChange={() => setPaymentMethod("cartao")}
                />
                Cartão de Crédito
              </div>
              <div>
                <input
                  type="radio"
                  name="pagamento"
                  value="pix"
                  checked={paymentMethod === "pix"}
                  onChange={() => setPaymentMethod("pix")}
                />
                Pix
              </div>
            </div>
          )}

          {isFree ? (
            <button className="btn confirm" onClick={handleVoltar}>
              Usar Plano Gratuito
            </button>
          ) : (
            paymentMethod && (
              <button className="btn confirm" onClick={handleConfirmar}>
                Confirmar Pagamento
              </button>
            )
          )}

          <button className="btn cancel" onClick={handleVoltar}>
            Voltar
          </button>
        </div>
      )}
    </div>
  );
}
