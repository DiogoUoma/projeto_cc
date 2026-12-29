// Confirme com a loja se estes diferenciais correspondem ao atendimento real.
const highlights = [
  { title: 'Sem pressa', text: 'Pet assustado ganha tempo para se acostumar com o lugar.' },
  { title: 'Você acompanha', text: 'Avisamos pelo WhatsApp quando ele estiver pronto.' },
  { title: 'Do jeito dele', text: 'Alergia, medo de secador, manha: anotamos tudo antes de começar.' },
]

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container about__grid">
        <div>
          <h2>Aqui, cliente tem nome, focinho e mania</h2>
          <p>O Aumigão é um petshop feito por gente que gosta de bicho. Cuidamos de cada um como cuidamos dos nossos: com paciência, carinho e um petisco no final.</p>
        </div>
        <dl className="highlights">
          {highlights.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
