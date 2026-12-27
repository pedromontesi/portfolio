import { Container } from "../Container";
import { Reveal } from '../Reveal';
import { SocialLinks } from '../SocialLinks';
import { ProjectShowcase } from '../ProjectShowcase';
import { AccordionGallery, AnimatedList, LogoLoop } from '../react-bits';

import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiWordpress,
  SiOpenjdk,
  SiSpring,
  SiPrisma,
  SiSymfony,
  SiDocker,
  SiMysql,
  SiLinux,
  SiSass,
  SiFigma,
  SiGulp,
} from 'react-icons/si';

const techLogos = [
  { node: <SiReact color="var(--color-primary)" />, title: 'React' },
  { node: <SiTypescript color="var(--color-primary)" />, title: 'TypeScript' },
  { node: <SiNodedotjs color="var(--color-primary)" />, title: 'Node.js' },
  { node: <SiPhp color="var(--color-primary)" />, title: 'PHP' },
  { node: <SiPython color="var(--color-primary)" />, title: 'Python' },
  { node: <SiWordpress color="var(--color-primary)" />, title: 'WordPress' },
  { node: <SiOpenjdk color="var(--color-primary)" />, title: 'Java' },
  { node: <SiSpring color="var(--color-primary)" />, title: 'Spring' },
  { node: <SiPrisma color="var(--color-primary)" />, title: 'Prisma' },
  { node: <SiSymfony color="var(--color-primary)" />, title: 'Symfony' },
  { node: <SiDocker color="var(--color-primary)" />, title: 'Docker' },
  { node: <SiMysql color="var(--color-primary)" />, title: 'MySQL' },
  { node: <SiLinux color="var(--color-primary)" />, title: 'Linux' },
  { node: <SiSass color="var(--color-primary)" />, title: 'Sass' },
  { node: <SiFigma color="var(--color-primary)" />, title: 'Figma' },
  { node: <SiGulp color="var(--color-primary)" />, title: 'Gulp' },
];


const whatsappUrl =
  'https://wa.me/5521967508895?text=Ol%C3%A1%2C%20Jo%C3%A3o!%20Quero%20um%20or%C3%A7amento%20para%20meu%20e-commerce.';

const services = [
  {
    title: 'Loja VTEX (IO e FastStore)',
    description: 'Desenvolvimento e ajustes de componentes, layout, vitrine (PLP), página de produto (PDP) e checkout.',
  },
  {
    title: 'WordPress e WooCommerce',
    description: 'Temas para loja virtual, com blocos e estilos sob medida.',
  },
  {
    title: 'Landing pages e sites',
    description: 'Páginas responsivas em React e TypeScript para divulgar produtos e serviços.',
  },
  {
    title: 'Correções e melhorias',
    description: 'Bugs de layout e de funcionamento em lojas que já estão no ar.',
  },
];

const galleryItems = [
  { image: '/projects/mottu.webp', label: 'Mottu Store', link: 'https://www.loja.mottu.com.br/' },
  { image: '/projects/santuario.webp', label: 'Santuário Nacional', link: 'https://www.lojasantuarionacional.com.br/' },
  { image: '/projects/skechers.webp', label: 'Skechers', link: 'https://www.skechers.com.br/' },
  { image: '/projects/provas2study.webp', label: 'Provas2Study', link: 'https://provas2.study/' },
];

export function Content() {
  return (
    <Container>

  <div id="about" className="bg-neutral-100 min-[600px]:p-10 pt-10">
        <div className="px-8 pb-8 text-graphite">
          <h1 className="text-4xl font-bold">
            Desenvolvedor freelancer de <span className="text-primary">e-commerce</span>
          </h1>
          <p className="mt-4 text-xl">
            Lojas virtuais em VTEX e WooCommerce, landing pages e correções para quem vende online.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-xl bg-graphite px-6 py-3 font-semibold text-white"
          >
            Pedir orçamento no WhatsApp
          </a>
          <SocialLinks className="mt-6" />
        </div>

        <Reveal>
          <div className="relative z-10 max-[600px]:pt-10 px-8">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={0.6}
            height={440}
            parallax={0}
            accentColor="var(--color-primary)"
            trigger="hover"
            overlayColor="#0b0b0c"
          />
        </div>
        </Reveal>

      <Reveal>
        <div>
        <div className="space-y-4 p-8 text-2xl leading-relaxed text-graphite">
          <p>
            Sou <span className="text-primary font-bold">desenvolvedor fullstack</span> e
            estudante de Análise e Desenvolvimento de Sistemas, com experiência em
            e-commerces de <span className="text-primary font-bold">grandes marcas</span>.
            Trabalho com{' '}
            <span className="text-primary font-bold">React, TypeScript, Node.js, PHP e Python</span>,
            além de <span className="text-primary font-bold">Laravel, Astro e WordPress</span>.
            Nas horas livres, crio projetos para aprender, como um app de watch party
            com WebRTC. Gosto de código limpo e estou sempre estudando algo novo.
          </p>
        </div>
        </div>
      </Reveal>

      <div className="relative z-10 p-8">
        <LogoLoop
          logos={techLogos}
          speed={80}
          direction="left"
          logoHeight={48}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#f5f5f5"
          ariaLabel="Tecnologias que utilizo"
        />
      </div>
  </div>


      <section id="services" className="relative z-10 mt-16 px-8 text-graphite">
        <h2 className="text-4xl">
          Serviços para <span className="text-primary font-bold">lojas virtuais</span>
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map(service => (
            <li key={service.title} className="rounded-2xl bg-neutral-100 p-6">
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="mt-2">{service.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div id="experience" className="relative z-10 pb-16 mt-16">
        <Reveal>
          <h2 className="text-graphite text-4xl p-8">
          Minha <span className="text-primary font-bold">experiência</span>
        </h2>
        </Reveal>

        <Reveal>
        <div className="px-8">
          <div className="mb-4">
            <h3 className="text-graphite text-2xl font-semibold">Desenvolvedor Full-Stack — Avanti Desenvolvimento de Sistemas LTDA</h3>
            <span className="text-graphite">2025 – 2026</span>
          </div>

          <AnimatedList
            accentColor="var(--color-primary)"
            staggerDelay={0.12}
            showGradients={false}
            displayScrollbar={false}
            items={[
              'Desenvolvimento e homologação de páginas de e-commerce em VTEX FastStore (React, Next.js, SCSS e GraphQL) para múltiplas marcas simultaneamente (Skechers, Mottu e Santuário Nacional).',
              'Responsável por mais de 100 demandas (IDs) resolvidas de forma independente, cobrindo criação de componentes, ajustes de layout e correções de bugs em PLP, PDP e Checkout.',
              'Homologação de funcionalidades com TypeScript, SCSS e JavaScript (jQuery e moderno), garantindo qualidade e aderência aos requisitos antes da publicação em produção.',
              'Colaboração diária em fluxo de Git (revisão e abertura de pull requests, versionamento e merge) em equipe multi-projeto.',
            ]}
          />
        </div>
        </Reveal>

      <Reveal>
        <div className="px-8">
          <div className="mb-4 mt-4">
            <h3 className="text-graphite text-2xl font-semibold">Desenvolvedor Full-Stack - Freelancer — provas2.study</h3>
            <span className="text-graphite">2026</span>
          </div>

        <AnimatedList
          accentColor="var(--color-primary)"
          staggerDelay={0.12}
          showGradients={false}
          displayScrollbar={false}
          items={[
            'Desenvolvimento de uma plataforma modular com HTML, CSS e TypeScript, contendo 2 módulos, 45 tópicos e 7 simulados com 452 questões e correção automática.',
            'Implementação de autenticação via Google OAuth e controle de acesso por turma, utilizando Supabase, PostgreSQL e políticas de Row Level Security (RLS) para proteção de conteúdos pagos.',
            'Estruturação do conteúdo em arquivos JSON independentes, facilitando a expansão da plataforma sem alterações na lógica principal.',
            'Desenvolvimento de interface responsiva com CSS modular, temas claro e escuro e componentes reutilizáveis.',
            'Publicação via cPanel, incluindo configuração de domínio, DNS e certificados SSL.'
          ]}
        />
        </div>


        </Reveal>

      </div>

      <div id="projects" className="relative z-10 pb-16">
        <Reveal>
          <h2 className="text-graphite text-4xl p-8 mt-16">
          Meu <span className="text-primary font-bold">Portfólio</span>
        </h2>
        </Reveal>
        <ProjectShowcase />
        <a
          href="https://github.com/pedromontesi"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-primary font-semibold px-8 pt-4"
        >
          Ver mais projetos no GitHub
        </a>
      </div>
    </Container>
  );
}
