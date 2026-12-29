import { services } from '../config.js'
import WhatsAppButton from './WhatsAppButton.jsx'

export default function Services() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <h2>Do que seu pet precisa hoje?</h2>
        <ul className="services">
          {services.map((service) => (
            <li className="service" key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.text}</p>
              <WhatsAppButton className="service__link" message={service.message}>
                {service.action}
              </WhatsAppButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
