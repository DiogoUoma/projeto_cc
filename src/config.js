// Todos os dados da loja ficam aqui.
// TROQUE antes de publicar: whatsapp, telefone, endereço e horários são exemplos.
export const store = {
  name: 'Aumigão',
  // Só números: 55 + DDD + número
  whatsapp: '5500000000000',
  phone: '(00) 00000-0000',
  address: 'Rua Exemplo, 123, Bairro, Cidade - UF',
  hours: [
    { days: 'Segunda a sexta', time: '00h às 00h' },
    { days: 'Sábado', time: '00h às 00h' },
  ],
}

export const defaultMessage = 'Olá, Aumigão! Quero agendar um horário para o meu pet.'

// Confirme se a loja oferece todos estes serviços.
export const services = [
  {
    name: 'Banho e tosa',
    text: 'Banho, secagem e tosa no ritmo do seu pet.',
    action: 'Agendar banho',
    message: 'Olá, Aumigão! Quero agendar um banho e tosa.',
  },
  {
    name: 'Veterinário',
    text: 'Consultas e vacinas para manter a saúde em dia.',
    action: 'Marcar consulta',
    message: 'Olá, Aumigão! Quero marcar uma consulta veterinária.',
  },
  {
    name: 'Hotelzinho',
    text: 'Um lugar para ele ficar enquanto você viaja.',
    action: 'Consultar vagas',
    message: 'Olá, Aumigão! Quero saber sobre vagas no hotelzinho.',
  },
  {
    name: 'Loja',
    text: 'Ração, petiscos, brinquedos e acessórios.',
    action: 'Perguntar por um produto',
    message: 'Olá, Aumigão! Estou procurando um produto para o meu pet.',
  },
]

export const navLinks = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

export const whatsappLink = (message = defaultMessage) =>
  `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`

export const phoneLink = `tel:+55${store.phone.replace(/\D/g, '')}`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`
