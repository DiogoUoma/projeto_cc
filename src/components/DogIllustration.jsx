export default function DogIllustration() {
  return (
    <svg className="dog" viewBox="0 0 440 440" role="img" aria-label="Cachorro caramelo sentado, sorrindo com a língua de fora">
      <circle cx="220" cy="230" r="200" fill="#ff7a5c" />
      {/* rabo */}
      <path className="dog__tail" d="M296 362c50 0 78-32 72-78" fill="none" stroke="#b8662b" strokeWidth="26" strokeLinecap="round" />
      {/* corpo */}
      <path d="M220 218c-66 0-98 74-98 150 0 34 20 48 48 48h100c28 0 48-14 48-48 0-76-32-150-98-150z" fill="#d98b45" />
      <path d="M220 262c-32 0-48 42-48 88 0 40 16 66 48 66s48-26 48-66c0-46-16-88-48-88z" fill="#fff" />
      {/* patas */}
      <g fill="#d98b45" stroke="#0d3b45" strokeWidth="4" strokeLinecap="round">
        <rect x="150" y="384" width="62" height="38" rx="19" />
        <rect x="228" y="384" width="62" height="38" rx="19" />
        <path d="M172 408v12M190 408v12M250 408v12M268 408v12" />
      </g>
      {/* coleira */}
      <path d="M154 262q66 38 132 0" fill="none" stroke="#0d3b45" strokeWidth="20" strokeLinecap="round" />
      <circle cx="220" cy="298" r="17" fill="#ffc933" stroke="#0d3b45" strokeWidth="4" />
      {/* cabeça */}
      <rect x="126" y="74" width="188" height="194" rx="92" fill="#d98b45" />
      <path d="M220 76c-16 0-20 30-18 62 2 24-46 38-46 76 0 34 28 54 64 54s64-20 64-54c0-38-48-52-46-76 2-32-2-62-18-62z" fill="#fff" />
      {/* orelhas */}
      <path d="M156 88c-44-14-76 22-76 74 0 40 16 62 34 58 26-6 28-66 60-96z" fill="#b8662b" />
      <path d="M284 88c44-14 76 22 76 74 0 40-16 62-34 58-26-6-28-66-60-96z" fill="#b8662b" />
      {/* rosto */}
      <g fill="#0d3b45">
        <circle cx="172" cy="162" r="13" />
        <circle cx="268" cy="162" r="13" />
        <path d="M196 186h48c8 0 10 8 6 14-8 12-18 18-30 18s-22-6-30-18c-4-6-2-14 6-14z" />
      </g>
      <circle cx="177" cy="157" r="4" fill="#fff" />
      <circle cx="273" cy="157" r="4" fill="#fff" />
      <path d="M202 232h36v18a18 18 0 0 1-36 0z" fill="#ff7a5c" />
      <path d="M220 216v14M180 222c6 16 32 18 40 8 8 10 34 8 40-8" fill="none" stroke="#0d3b45" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
