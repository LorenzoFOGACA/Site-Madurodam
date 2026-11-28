export interface OpeningHourItem {
  label: string;
  value: string;
}

export const restaurantConfig = {
  name: 'Restaurante Madurodam',
  shortName: 'Madurodam',
  foundedYear: 1993,
  city: 'Holambra',
  state: 'SP',
  tagline: 'Sabor caseiro brasileiro com raízes holandesas no coração de Holambra.',

  contact: {
    // Telefones fixos confirmados do estabelecimento
    phones: [
      { display: '(19) 3802-2382', href: 'tel:+551938022382' },
      { display: '(19) 3802-4292', href: 'tel:+551938024292' },
    ],
    email: 'rest.madurodam@gmail.com',

    /**
     * ATENÇÃO: Atualize abaixo com o número oficial de WhatsApp do restaurante
     * no formato DDI + DDD + número (apenas dígitos, ex.: '5519999999999').
     * Se desejar exibir o número por extenso na tela, preencha `whatsappDisplay`.
     */
    whatsappDigits: '5519999999999',
    whatsappDisplay: '',
    defaultWhatsAppMessage:
      'Olá! Gostaria de falar com o Restaurante Madurodam para tirar uma dúvida.',
  },

  address: {
    street: 'Praça dos Pioneiros, 56',
    district: 'Centro',
    cityState: 'Holambra, SP',
    zip: 'CEP 13825-000',
    full: 'Praça dos Pioneiros, 56 – Centro, Holambra, SP – CEP 13825-000',
    // Links reais de navegação e mapa integrado
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+dos+Pioneiros+56+Holambra+SP+13825-000',
    wazeUrl:
      'https://waze.com/ul?q=Pra%C3%A7a%20dos%20Pioneiros%2C%2056%2C%20Holambra%2C%20SP',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Pra%C3%A7a+dos+Pioneiros,+56,+Holambra,+SP,+13825-000&output=embed',
  },

  /**
   * EDITE AQUI os horários confirmados de funcionamento.
   * Mantido de forma neutra para evitar horários não confirmados.
   */
  openingHours: [
    {
      label: 'Almoço e Jantar',
      value: 'Consulte os horários atualizados pelo telefone (19) 3802-2382 ou WhatsApp',
    },
    {
      label: 'Finais de semana e feriados',
      value: 'Confirme o atendimento do dia antes da sua visita',
    },
  ] as OpeningHourItem[],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = restaurantConfig.contact.whatsappDigits.replace(/\D/g, '');
  const message = encodeURIComponent(
    customMessage || restaurantConfig.contact.defaultWhatsAppMessage
  );
  return `https://wa.me/${digits}?text=${message}`;
}
