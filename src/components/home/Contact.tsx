import { Mail, MapPin } from 'lucide-react';
import { Instagram } from '../ui/BrandIcons';
import { toast } from 'sonner';
import ContactForm from '../ui/ContactForm';
import { useContactForm } from '../../lib/useContactForm';

export default function Contact() {
  const contactForm = useContactForm(() =>
    toast.success('Mensagem enviada com sucesso! Retornaremos em breve.'),
  );

  const contactItems = [
    {
      icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />,
      label: 'Email',
      value: 'comunidade.cafebugado@gmail.com',
      href: 'mailto:comunidade.cafebugado@gmail.com',
      description: 'Fale com a gente para dúvidas, sugestões ou parcerias. Resposta em até 24h.',
    },
    {
      icon: (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      ),
      label: 'WhatsApp',
      value: '+55 11 96188-9886',
      href: 'https://wa.me/5511961889886',
      description: 'Canal direto para falar com a comunidade e tirar dúvidas rápidas. Seg a sex, das 9h às 18h.',
    },
    {
      icon: <Instagram className="h-[18px] w-[18px]" strokeWidth={1.75} />,
      label: 'Instagram',
      value: '@comunidadecafebugado',
      href: 'https://www.instagram.com/comunidadecafebugado/',
      description: 'Siga nossa página para acompanhar conteúdos, eventos e bastidores.',
    },
    {
      icon: <MapPin className="h-[18px] w-[18px]" strokeWidth={1.75} />,
      label: 'Localização',
      value: 'Brasil',
      href: null,
      description: 'Atendimento remoto para todo o Brasil.',
    },
  ];

  return (
    <section
      id="contato"
      className="pt-12 pb-20 md:pt-16 md:pb-24"
    >
      <div className="mx-auto w-full max-w-site px-4 md:px-8">
        {/* Header */}
        <header className="mb-10 max-w-2xl md:mb-12">
          <p className="mb-4 font-mono text-meta text-fg-3">
            Fale com a gente
          </p>
          <h1 className="text-h1 text-fg md:text-[44px] md:leading-[48px]">
            Contato
            <span className="cursor-mark" aria-hidden="true" />
          </h1>
          <p className="mt-4 text-large text-fg-2">
            Você conta sua ideia, dúvida ou sugestão e vamos conversar.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          {/* Left: Contact Cards */}
          <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface shadow-soft dark:shadow-none">
            {contactItems.map((item) => (
              <li key={item.label} className="flex items-start gap-4 p-5">
                <span className="mt-0.5 shrink-0 text-fg-3" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="mb-1 text-meta text-fg-3">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="break-all text-body font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-body font-medium text-fg">{item.value}</span>
                  )}
                  <p className="mt-1.5 text-sm leading-6 text-fg-2">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Right: Contact Form */}
          <div className="rounded-card border border-line bg-surface p-6 shadow-soft md:p-8 dark:shadow-none">
            <h2
              id="fale-com-a-comunidade"
              tabIndex={-1}
              className="mb-6 text-h3 text-fg outline-hidden"
            >
              Fale com a comunidade
            </h2>

            <ContactForm state={contactForm} idPrefix="contato" messageRows={5} />
          </div>
        </div>
      </div>
    </section>
  );
}
