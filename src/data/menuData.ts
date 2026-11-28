export type MenuCategoryId =
  | 'self-service'
  | 'pratos-especiais'
  | 'pizzas'
  | 'lanches'
  | 'porcoes'
  | 'marmitex';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  tag?: string;
  /** Campo opcional e editável. Se não preenchido, exibe orientação de consulta. */
  price?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  title: string;
  description: string;
  availabilityNote: string;
  items: MenuItem[];
}

/**
 * CARDÁPIO EDITÁVEL:
 * Adicione, remova ou atualize itens e valores (`price: 'R$ ...'`) conforme o cardápio vigente.
 * Nenhuma informação ou preço não confirmado foi inventado.
 */
export const menuCategories: MenuCategory[] = [
  {
    id: 'self-service',
    label: 'Self-Service',
    title: 'Buffet Self-Service',
    description:
      'Culinária caseira brasileira preparada diariamente com opções variadas de saladas, pratos frios, acompanhamentos quentes e carnes.',
    availabilityNote: 'Disponível nas modalidades por quilo e à vontade',
    items: [
      {
        id: 'ss-quilo',
        name: 'Self-Service por Quilo',
        tag: 'Diário',
        description:
          'Monte seu prato livremente entre saladas, pratos quentes e carnes do dia.',
      },
      {
        id: 'ss-vontade',
        name: 'Self-Service à Vontade',
        tag: 'Diário',
        description:
          'Opção completa com acesso livre ao buffet de pratos frios, quentes e carnes do dia.',
      },
      {
        id: 'ss-virado',
        name: 'Virado à Paulista',
        tag: 'Quintas-feiras',
        description:
          'Tradição semanal servida às quintas-feiras no buffet do restaurante.',
      },
      {
        id: 'ss-feijoada',
        name: 'Feijoada da Casa',
        tag: 'Sazonal / Inverno',
        description:
          'Servida tradicionalmente nos meses frios. Consulte os dias da semana disponíveis.',
      },
    ],
  },
  {
    id: 'pratos-especiais',
    label: 'Pratos Especiais',
    title: 'Pratos Especiais & À la Carte',
    description:
      'Receitas que unem a cozinha brasileira às raízes holandesas da família fundadora, além de clássicos preparados na hora.',
    availabilityNote: 'Consulte acompanhamentos e porcionamento no atendimento',
    items: [
      {
        id: 'pe-joelho',
        name: 'Joelho de Porco com Salsichão Holandês',
        tag: 'Clássico da Casa',
        description:
          'Um dos pratos mais tradicionais do Madurodam, valorizando a culinária europeia presente em Holambra.',
      },
      {
        id: 'pe-salsichao',
        name: 'Salsichão Defumado à Moda Holandesa',
        tag: 'Tradição Holandesa',
        description:
          'Salsichão defumado acompanhado por preparos típicos da receita tradicional da casa.',
      },
      {
        id: 'pe-picanha',
        name: 'Picanha na Pedra',
        tag: 'À la Carte',
        description:
          'Corte especial servido na pedra. Consulte opções de acompanhamentos e tamanho.',
      },
      {
        id: 'pe-parmegiana',
        name: 'Parmegianas e Carnes & Peixes',
        tag: 'À la Carte',
        description:
          'Opções variadas de carnes, peixes e parmegianas preparadas sob pedido.',
      },
    ],
  },
  {
    id: 'pizzas',
    label: 'Pizzas',
    title: 'Pizzas Tradicionais e Especiais',
    description:
      'Seleção de pizzas tradicionais e receitas especiais da casa para consumo no salão ou retirada.',
    availabilityNote: 'Consulte sabores do dia e tamanhos disponíveis',
    items: [
      {
        id: 'pz-madurodam',
        name: 'Pizza Madurodam',
        tag: 'Especial da Casa',
        description:
          'Receita tradicional que leva o nome do restaurante. Consulte a composição atual.',
      },
      {
        id: 'pz-moda',
        name: 'Moda da Casa',
        tag: 'Especial',
        description:
          'Uma das opções clássicas do cardápio de pizzas do estabelecimento.',
      },
      {
        id: 'pz-portuguesa',
        name: 'Portuguesa & Toscana',
        tag: 'Tradicional',
        description:
          'Sabores clássicos preparados sob encomenda no atendimento da casa.',
      },
      {
        id: 'pz-queijos',
        name: 'Quatro Queijos & Rúcula',
        tag: 'Tradicional',
        description:
          'Opções tradicionais e variadas disponíveis no cardápio de pizzas.',
      },
    ],
  },
  {
    id: 'lanches',
    label: 'Lanches',
    title: 'Lanches',
    description:
      'Lanches preparados na hora para quem busca uma refeição prática à noite ou para retirada.',
    availabilityNote: 'Consulte as opções de lanches disponíveis no dia',
    items: [
      {
        id: 'ln-tradicionais',
        name: 'Lanches Tradicionais da Casa',
        description:
          'Opções preparadas na hora no atendimento noturno. Consulte os sabores e adicionais pelo WhatsApp.',
      },
      {
        id: 'ln-prato',
        name: 'Opções para Consumo ou Retirada',
        description:
          'Disponível para aproveitar no salão ou encomendar para retirada no balcão.',
      },
    ],
  },
  {
    id: 'porcoes',
    label: 'Porções',
    title: 'Porções para Compartilhar',
    description:
      'Porções variadas ideais para acompanhar encontros entre amigos, famílias e turistas em Holambra.',
    availabilityNote: 'Consulte o cardápio atualizado de porções no atendimento',
    items: [
      {
        id: 'pr-variadas',
        name: 'Porções Variadas da Casa',
        description:
          'Opções preparadas na hora para compartilhar à mesa. Consulte disponibilidade e tamanhos.',
      },
      {
        id: 'pr-bebidas',
        name: 'Acompanhamentos e Bebidas',
        description:
          'Consulte a carta de bebidas e porções disponíveis durante o atendimento.',
      },
    ],
  },
  {
    id: 'marmitex',
    label: 'Marmitex',
    title: 'Marmitex & Atendimento Empresarial',
    description:
      'Refeições prontas com o sabor do restaurante, com flexibilidade na escolha de tamanho e montagem.',
    availabilityNote: 'Retirada no balcão e consulta para empresas',
    items: [
      {
        id: 'mx-personalizada',
        name: 'Marmitex Personalizada',
        tag: 'Sob medida',
        description:
          'Escolha o tamanho e monte sua refeição com os itens disponíveis do dia.',
      },
      {
        id: 'mx-empresas',
        name: 'Atendimento a Empresas e Mensalistas',
        tag: 'Corporativo',
        description:
          'Condições especiais para grupos corporativos e entregas empresariais. Consulte quantidade mínima e rotas.',
      },
    ],
  },
];
