import { whatsappLink } from '../config.js'

export default function WhatsAppButton({ message, className = 'button', children }) {
  return (
    <a className={className} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
