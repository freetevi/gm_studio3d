const WHATSAPP_NUMBER = '5581993408356'

/** Link do WhatsApp com a mensagem ja escrita. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP = whatsappLink('Oi, vim pelo site da GM Figures.')

export const INSTAGRAM = 'https://www.instagram.com/gm_studio.3d'

export type NavLink = { label: string; href: string; external?: boolean }

export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#topo' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Peças', href: '#pecas' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contato', href: '#contato' },
]
