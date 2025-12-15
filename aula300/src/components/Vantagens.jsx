import CardVantagem from './CardVantagem'
import '../styles/vantagens.css'


export default function Vantagens() {
return (
<section className="vantagens" id="vantagens">
<h2>Por que escolher o Restaurante Popular Saudável?</h2>
<div className="cards">
<CardVantagem />
<CardVantagem />
<CardVantagem />
</div>
</section>
)
}