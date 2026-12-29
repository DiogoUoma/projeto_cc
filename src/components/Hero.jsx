import DogIllustration from './DogIllustration.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>Seu melhor amigo merece um Aumigão</h1>
          <p>Banho, consulta, hospedagem e petiscos em um lugar só. Conte do que seu pet precisa e a gente combina o horário.</p>
          <WhatsAppButton>Agendar pelo WhatsApp</WhatsAppButton>
        </div>
        <DogIllustration />
      </div>
    </section>
  )
}
