export interface MediaAsset {
  src: string;
  alt: string;
}

export interface GalleryItem extends MediaAsset {
  id: string;
  title: string;
  category: 'Ambiente' | 'Pratos' | 'Pizzas' | 'Buffet';
}

/**
 * IMAGENS SUBSTITUÍVEIS:
 * Basta trocar qualquer URL abaixo pelo caminho local das fotos reais
 * (ex.: '/images/fachada-madurodam.jpg' dentro da pasta `public/images/`).
 */
export const mediaAssets = {
  hero: {
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mesa farta com carnes grelhadas e acompanhamentos no estilo acolhedor do Restaurante Madurodam',
  },
  history: {
    src: 'https://images.unsplash.com/photo-1768400777008-148b0aae6346?auto=format&fit=crop&w=1400&q=80',
    alt: 'Salão acolhedor com mesas de madeira e iluminação quente representando o ambiente familiar do restaurante',
  },
  categories: {
    'self-service': {
      src: 'https://images.unsplash.com/photo-1645932058657-750f3c2656ca?auto=format&fit=crop&w=1200&q=80',
      alt: 'Variedade de saladas, legumes e preparos frescos do buffet self-service',
    },
    'pratos-especiais': {
      src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80',
      alt: 'Prato especial servido à la carte com corte de carne grelhada',
    },
    pizzas: {
      src: 'https://images.unsplash.com/photo-1751200884901-c1c6f43ae1d6?auto=format&fit=crop&w=1200&q=80',
      alt: 'Pizza artesanal assada na hora com queijo derretido e manjericão',
    },
    lanches: {
      src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
      alt: 'Lanches preparados na hora para consumo no local ou retirada',
    },
    porcoes: {
      src: 'https://images.unsplash.com/photo-1769638913875-6210d07c79de?auto=format&fit=crop&w=1200&q=80',
      alt: 'Porções e acompanhamentos preparados para compartilhar em grupo',
    },
    marmitex: {
      src: 'https://images.unsplash.com/photo-1639696316300-ee056340f3c2?auto=format&fit=crop&w=1200&q=80',
      alt: 'Opções variadas para montagem de marmitex sob medida',
    },
  },
  gallery: [
    {
      id: 'g1',
      title: 'Seleção de carnes e pratos preparados na hora',
      category: 'Pratos',
      src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
      alt: 'Carnes grelhadas e legumes servidos à mesa',
    },
    {
      id: 'g2',
      title: 'Salão acolhedor para famílias e grupos',
      category: 'Ambiente',
      src: 'https://images.unsplash.com/photo-1768400777008-148b0aae6346?auto=format&fit=crop&w=1200&q=80',
      alt: 'Ambiente interno com mesas de madeira e clima familiar',
    },
    {
      id: 'g3',
      title: 'Pizzas tradicionais e especiais da casa',
      category: 'Pizzas',
      src: 'https://images.unsplash.com/photo-1751200884901-c1c6f43ae1d6?auto=format&fit=crop&w=1200&q=80',
      alt: 'Pizza assada com queijo e ervas frescas',
    },
    {
      id: 'g4',
      title: 'Buffet diário com saladas e pratos quentes',
      category: 'Buffet',
      src: 'https://images.unsplash.com/photo-1645932058657-750f3c2656ca?auto=format&fit=crop&w=1200&q=80',
      alt: 'Tigelas com preparos frescos para o self-service',
    },
    {
      id: 'g5',
      title: 'Pratos à la carte servidos à mesa',
      category: 'Pratos',
      src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80',
      alt: 'Corte bovino grelhado servido em prato branco',
    },
    {
      id: 'g6',
      title: 'Fornada de pizzas no atendimento noturno',
      category: 'Pizzas',
      src: 'https://images.unsplash.com/photo-1680798727321-2564d4ef4fdf?auto=format&fit=crop&w=1200&q=80',
      alt: 'Preparo de pizza em forno quente',
    },
  ] as GalleryItem[],
} as const;
