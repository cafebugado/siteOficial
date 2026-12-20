import { Users, Calendar, BookOpen, Code, Share2, Coffee, MessageSquare, Award, LucideIcon } from 'lucide-react';

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

function FeatureItem({ icon: Icon, title, description }: FeatureItemProps) {
  return (
    <div className="border-t border-line pt-5">
      <div className="mb-2 flex items-center gap-2.5">
        <Icon className="h-[18px] w-[18px] shrink-0 text-fg-3" strokeWidth={1.75} aria-hidden="true" />
        <h3 className="text-body font-medium text-fg">{title}</h3>
      </div>
      <p className="text-sm leading-6 text-fg-2">{description}</p>
    </div>
  );
}

export default function Features() {
  const features = [
    {
      icon: Users,
      title: 'Comunidade',
      description: 'Conecte-se com desenvolvedores, designers e entusiastas de tecnologia com interesses similares.'
    },
    {
      icon: Calendar,
      title: 'Prática Real',
      description: 'Aplique o que aprende em desafios práticos e contribuições reais da comunidade.'
    },
    {
      icon: BookOpen,
      title: 'Artigos',
      description: 'Explore conteúdos escritos pela comunidade sobre tecnologias, tendências e boas práticas.'
    },
    {
      icon: Code,
      title: 'Projetos',
      description: 'Colabore em projetos open source e construa seu portfólio junto com a comunidade.'
    },
    {
      icon: Share2,
      title: 'Networking',
      description: 'Amplie sua rede profissional e encontre mentores e parceiros para seus projetos.'
    },
    {
      icon: Coffee,
      title: 'Café',
      description: 'Porque não existe código sem café. Compartilhe sua bebida favorita enquanto programa.'
    },
    {
      icon: MessageSquare,
      title: 'Fórum',
      description: 'Faça perguntas, compartilhe soluções e ajude outros membros em um ambiente colaborativo.'
    },
    {
      icon: Award,
      title: 'Reconhecimento',
      description: 'Ganhe destaque por suas contribuições e ajuda a outros membros da comunidade.'
    }
  ];

  return (
    <section id="about" className="border-t border-line bg-deep py-16 md:py-24">
      <div className="mx-auto max-w-site px-4 md:px-8">
        <div className="mb-12 grid gap-4 md:mb-16 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h2 className="text-h2 text-fg md:text-[36px] md:leading-[42px]">
            O que você encontra no Café Bugado
          </h2>
          <p className="max-w-lg text-large text-fg-2">
            Muito mais que uma comunidade de tecnologia, somos um ponto de encontro para quem respira inovação.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureItem
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
