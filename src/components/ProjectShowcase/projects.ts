export type Category = 'institutional' | 'landing' | 'commerce';

export interface Project {
  title: string;
  description: string;
  tag: string;
  category: Category;
  href: string;
  image?: string;
  imagePosition?: string;
}

export const categories: { id: Category; label: string }[] = [
  { id: 'institutional', label: 'Sites institucionais & portais' },
  { id: 'landing', label: 'Landing pages' },
  { id: 'commerce', label: 'E-commerce & sistemas' },
];

export const projects: Project[] = [
  {
    title: 'Mottu Store',
    description: 'E-commerce de peças e acessórios para motos.',
    tag: 'VTEX FastStore',
    category: 'commerce',
    href: 'https://www.loja.mottu.com.br/',
    image: '/projects/mottu.webp',
  },
  {
    title: 'Santuário Nacional',
    description: 'Loja oficial do Santuário Nacional.',
    tag: 'VTEX FastStore',
    category: 'commerce',
    href: 'https://www.lojasantuarionacional.com.br/',
    image: '/projects/santuario.webp',
  },
  {
    title: 'Skechers',
    description: 'Loja brasileira de calçados da Skechers.',
    tag: 'E-commerce',
    category: 'commerce',
    href: 'https://www.skechers.com.br/',
    image: '/projects/skechers.webp',
  },
  {
    title: 'Provas2Study',
    description: 'Plataforma de estudos de biomedicina com resumos e simulados.',
    tag: 'Educação',
    category: 'commerce',
    href: 'https://provas2.study/',
    image: '/projects/provas2study.webp',
    imagePosition: 'top left',
  },
  {
    title: 'Watch Party',
    description: 'Assistir em grupo em tempo real com React, Socket.IO e WebRTC.',
    tag: 'Tempo real',
    category: 'commerce',
    href: 'https://watch-party-qks5.onrender.com/',
    image: '/projects/watch-party.webp',
  },
  {
    title: 'Atendimento com MCP',
    description: 'Chat de e-commerce em Python com FastAPI, agente, servidor MCP e SQLite.',
    tag: 'IA',
    category: 'commerce',
    href: 'https://github.com/pedromontesi/mcp_python',
  },
  {
    title: 'Get Achievements',
    description: 'Conquistas do RetroAchievements com API em Axum e front em Leptos.',
    tag: 'Rust',
    category: 'commerce',
    href: 'https://github.com/pedromontesi/get_achievements',
  },
  {
    title: 'Base Theme',
    description: 'Tema de blocos para WordPress e WooCommerce, com Sass.',
    tag: 'WordPress',
    category: 'commerce',
    href: 'https://github.com/pedromontesi/base-theme',
  },
  {
    title: 'Loja de Barbearia',
    description: 'Tema WordPress e WooCommerce para uma loja de produtos de barbearia.',
    tag: 'WordPress',
    category: 'commerce',
    href: 'https://github.com/pedromontesi/wodpress-barbeiro-theme',
  },
  {
    title: 'API de Pessoas',
    description: 'CRUD com TypeScript, Express e PostgreSQL, organizado em camadas.',
    tag: 'Back-end',
    category: 'commerce',
    href: 'https://github.com/pedromontesi/person-api',
  },
  {
    title: 'Greenville',
    description: 'Página de condomínio com pedido de orçamento, em React e TypeScript.',
    tag: 'Imobiliária',
    category: 'landing',
    href: 'https://greenville-sage.vercel.app/',
  },
];
