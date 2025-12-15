import Prato from './Prato'
import '../styles/cardapio.css'


export default function Cardapio() {
return (
<section className="cardapio" id="cardapio">
<h2>Nosso Cardápio da Semana</h2>
<div className="cards">
<Prato />
<Prato />
<Prato />
<Prato />
</div>
</section>
)
}