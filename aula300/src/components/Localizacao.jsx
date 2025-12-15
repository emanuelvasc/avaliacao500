import '../styles/localizacao.css'

export default function Localizacao() {
  return (
    <section className="localizacao" id="localizacao">
      <h2>Onde Estamos</h2>
      <p>Rua dos Sabores, 123 | Bairro Saúde | Cidade/UF</p>

      <div className="mapa">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.577091041322!2d-42.364691523854646!3d-21.129420276778593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbcc79a387e9b41%3A0x608a37d7a38aa376!2sSENAI%20MURIA%C3%89!5e0!3m2!1spt-BR!2sbr!4v1765825924789!5m2!1spt-BR!2sbr"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  )
}
