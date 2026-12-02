export type BoutiqueIconKey = 'whatsapp' | 'instagram' | 'waze' | 'catalog' | 'shop';

export interface BoutiqueLinkItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  icon: BoutiqueIconKey;
  primary?: boolean;
}

/**
 * URL oficial da loja online confirmada no projeto.
 * Caso precise ocultar o botão "Loja online" temporariamente, deixe como string vazia ('').
 * O cartão nunca renderiza links com "#".
 */
export const ECOMMERCE_URL = 'https://genesisboutique.com.br/';

/**
 * Busca provisória preservada do código anterior.
 * IMPORTANTE: confirmar o endereço oficial da boutique antes de publicar coordenadas definitivas.
 */
const PROVISIONAL_WAZE_URL =
  'https://waze.com/ul?q=Av.%20Independ%C3%AAncia%2C%20Quadra%2097%2C%20Lote%2026%2C%20Sala%204%2C%20Jardim%20Atl%C3%A2ntico%2C%20Goi%C3%A2nia%2C%20GO&navigate=yes';

const WHATSAPP_NUMBER = '5562982007464';

export const BOUTIQUE_INFO = {
  name: 'Gênesis Boutique',
  tagline: 'Moda infantil para momentos especiais.',
  location: 'Goiânia • Goiás',
  footerPhrase: 'Momentos especiais começam com carinho.',
  copyright: '© Gênesis Boutique',
  instagramHandle: '@genesisbabyboutique',
  logoSrc: './assets/logo-genesis.png',
} as const;

function hasConfirmedHttpUrl(url: string): boolean {
  return /^https?:\/\/.+/i.test(url.trim());
}

export function getBoutiqueLinks(): BoutiqueLinkItem[] {
  const links: BoutiqueLinkItem[] = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      subtitle: 'Atendimento e pedidos',
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      icon: 'whatsapp',
      primary: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      subtitle: 'Conheça nossas novidades',
      href: 'https://www.instagram.com/genesisbabyboutique/',
      icon: 'instagram',
    },
    {
      id: 'waze',
      label: 'Como chegar • Waze',
      subtitle: 'Visite nossa boutique',
      href: PROVISIONAL_WAZE_URL,
      icon: 'waze',
    },
  ];

  // Botão "Loja online" exibido apenas quando houver URL oficial confirmada (nunca utiliza "#").
  if (hasConfirmedHttpUrl(ECOMMERCE_URL)) {
    links.push({
      id: 'loja-online',
      label: 'Loja online',
      subtitle: 'Compre com a Gênesis',
      href: ECOMMERCE_URL.trim(),
      icon: 'shop',
    });
  }

  return links;
}
