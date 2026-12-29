# Aumigão Petshop

Site institucional de página única (landing page) para o petshop Aumigão. Apresenta a loja e os serviços e leva o visitante a agendar pelo WhatsApp.

É um projeto somente de front-end: não tem backend, banco de dados nem formulários. Os botões de agendamento abrem uma conversa no WhatsApp com a mensagem já preenchida.

## Seções da página

- **Início:** chamada principal com botão de agendamento
- **Serviços:** banho e tosa, veterinário, hotelzinho e loja, cada um com sua própria mensagem de WhatsApp
- **Sobre:** apresentação e diferenciais da loja
- **Contato:** endereço com link para o Google Maps, horários e telefone

O layout é responsivo.

## Tecnologias

- [React 19](https://react.dev/) para a interface
- [Vite 8](https://vite.dev/) para desenvolvimento e build
- JavaScript (JSX)
- CSS puro, com variáveis CSS
- Google Fonts: Baloo 2 e Nunito

## Como rodar

Requisitos: Node.js 20.19 ou superior da linha 20, ou 22.12 em diante, e npm.

```bash
git clone https://github.com/DiogoUoma/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

O terminal mostra o endereço local, por padrão `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Serve localmente a versão gerada em `dist` |

## Personalização

> **Antes de publicar:** o WhatsApp, o telefone, o endereço e os horários atuais são exemplos e precisam ser trocados.

| O que mudar | Onde |
| --- | --- |
| Nome, WhatsApp, telefone, endereço e horários | `store` em `src/config.js` |
| Serviços e suas mensagens | `services` em `src/config.js` |
| Links do menu | `navLinks` em `src/config.js` |
| Diferenciais da loja | `highlights` em `src/components/About.jsx` |
| Cores e fontes | Variáveis no início de `src/styles.css` |
| Título e descrição da página | `index.html` |

O número do WhatsApp deve ter só dígitos: 55 + DDD + número.

## Estrutura

```text
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── components/     # Seções e componentes da página
│   ├── App.jsx         # Montagem da página
│   ├── config.js       # Dados da loja, serviços e links
│   ├── main.jsx        # Ponto de entrada do React
│   └── styles.css      # Estilos
└── vite.config.js
```

## Publicação

`npm run build` gera arquivos estáticos em `dist`, que podem ser publicados em qualquer hospedagem de sites estáticos. A configuração atual supõe que o site fique na raiz do domínio. Para publicar em uma subpasta, como no GitHub Pages de um projeto, ajuste a opção `base` em `vite.config.js` e o caminho `/favicon.svg` em `src/components/Header.jsx`.
