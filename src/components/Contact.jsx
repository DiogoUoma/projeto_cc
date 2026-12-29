import { mapsLink, phoneLink, store } from '../config.js'
import WhatsAppButton from './WhatsAppButton.jsx'

export default function Contact() {
  return (
    <section className="section contact" id="contato">
      <div className="container contact__grid">
        <div>
          <h2>Venha nos visitar</h2>
          <p>Traga seu pet para conhecer a loja ou chame a gente antes para reservar um horário.</p>
          <WhatsAppButton>Chamar no WhatsApp</WhatsAppButton>
        </div>
        <address className="contact__card">
          <h3>Endereço</h3>
          <p>{store.address}</p>
          <p><a href={mapsLink} target="_blank" rel="noopener noreferrer">Ver no Google Maps</a></p>
          <h3>Horário</h3>
          {store.hours.map((item) => (
            <p key={item.days}>{item.days}: {item.time}</p>
          ))}
          <h3>Telefone</h3>
          <p><a href={phoneLink}>{store.phone}</a></p>
        </address>
      </div>
    </section>
  )
}
