import "../styles/contato.css";

export default function Contato() {
return (
<div className="page">
<div className="contato-container">
<h2>Fale Conosco</h2>

<input
type="text"
placeholder="Seu Nome"
/>

<input
type="email"
placeholder="Seu E-mail"
/>

<button>Enviar Mensagem</button>
</div>

<footer className="footer">
<p className="footer-title">
Restaurante Popular Saudável | Alimentação Inteligente
</p>
<p>Av. Paulista, 1000 - São Paulo/SP</p>
<p className="copy">
© 2024 Todos os direitos reservados.
</p>
</footer>
</div>
);
}