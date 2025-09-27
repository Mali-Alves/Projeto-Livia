export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>ComentAí</h3>
        <p>Para qualquer dúvida, entre em contato conosco pelo número: +55 (11) 98374-2341</p>


        <p className="footer-copy">
          ©️ {new Date().getFullYear()} ComentAí — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}