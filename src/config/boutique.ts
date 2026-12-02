export type BoutiqueIconKey = 'whatsapp' | 'instagram' | 'waze' | 'catalog' | 'shop';

export interface BoutiqueLinkItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  icon: BoutiqueIconKey;
  primary?: boolean;
}

// CONFIGURAÇÃO: link oficial da loja online da Gênesis Boutique.
export const ECOMMERCE_URL = 'https://genesisboutique.com.br/';

export const BOUTIQUE_INFO = {
  name: 'Gênesis Boutique',
  tagline: 'Moda infantil para momentos especiais.',
  caption: 'Tudo em um só lugar',
  city: 'Goiânia · Goiás',
  phoneDisplay: '(62) 98200-7464',
  phoneRaw: '+5562982007464',
  instagramHandle: '@genesisbabyboutique',
  addressLine1: 'Av. Independência, Quadra 97, Lote 26, Sala 4',
  addressLine2: 'Jardim Atlântico, Goiânia - GO',
  fullAddress:
    'Av. Independência, Quadra 97, Lote 26, Sala 4, Jardim Atlântico, Goiânia - GO',
  logoSrc: '/assets/logo-genesis.png',
  wazeUrl:
    'https://waze.com/ul?q=Av.%20Independ%C3%AAncia%2C%20Quadra%2097%2C%20Lote%2026%2C%20Sala%204%2C%20Jardim%20Atl%C3%A2ntico%2C%20Goi%C3%A2nia%2C%20GO&navigate=yes',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.%20Independ%C3%AAncia%2C%20Quadra%2097%2C%20Lote%2026%2C%20Sala%204%2C%20Jardim%20Atl%C3%A2ntico%2C%20Goi%C3%A2nia%2C%20GO',
} as const;

export function getBoutiqueLinks(): BoutiqueLinkItem[] {
  return [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      subtitle: 'Atendimento e pedidos',
      href: 'https://wa.me/5562982007464?text=Ol%C3%A1%21%20Vim%20pelo%20cart%C3%A3o%20digital%20da%20G%C3%AAnesis%20Boutique%20e%20gostaria%20de%20atendimento.',
      icon: 'whatsapp',
      primary: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      subtitle: 'Novidades e inspirações',
      href: 'https://www.instagram.com/genesisbabyboutique/',
      icon: 'instagram',
    },
    {
      id: 'waze',
      label: 'Como chegar · Waze',
      subtitle: 'Visite nossa loja em Goiânia',
      href: BOUTIQUE_INFO.wazeUrl,
      icon: 'waze',
    },
    {
      id: 'loja-online',
      label: 'Loja online',
      subtitle: 'Compre pelo nosso e-commerce',
      href: ECOMMERCE_URL,
      icon: 'shop',
    },
  ];
}

export function downloadBoutiqueVCard(): void {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${BOUTIQUE_INFO.name}`,
    `ORG:${BOUTIQUE_INFO.name}`,
    `TEL;TYPE=CELL,VOICE:${BOUTIQUE_INFO.phoneRaw}`,
    `ADR;TYPE=WORK:;;${BOUTIQUE_INFO.addressLine1};Goiânia;GO;;Brasil`,
    `URL:${ECOMMERCE_URL}`,
    `NOTE:${BOUTIQUE_INFO.tagline} Instagram: ${BOUTIQUE_INFO.instagramHandle}`,
    'END:VCARD',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/vcard;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'genesis-boutique.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
