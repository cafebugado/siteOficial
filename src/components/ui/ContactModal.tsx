import { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle } from 'lucide-react';
import { z } from 'zod';
import { toast } from 'sonner';
import { buttonClasses, fieldClasses, fieldErrorClasses, labelClasses } from './styles';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Nome deve ter pelo menos 2 caracteres' }),
  email: z.string().email({ message: 'Email inválido' }),
  subject: z.string().min(3, { message: 'Assunto deve ter pelo menos 3 caracteres' }),
  message: z.string().min(10, { message: 'Mensagem deve ter pelo menos 10 caracteres' }),
});

type ContactForm = z.infer<typeof contactSchema>;
type FormErrors = Partial<Record<keyof ContactForm, string>>;

const inputClass = (hasError: boolean) => fieldClasses(!!hasError);

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!showThankYou) return;
    const timer = setTimeout(() => {
      setShowThankYou(false);
      onClose();
    }, 6000);
    return () => clearTimeout(timer);
  }, [showThankYou, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ContactForm;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      toast.error('Verifique os campos antes de enviar.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
        setShowThankYou(true);
      } else {
        toast.error(data.error || 'Erro ao enviar mensagem. Tente novamente.');
      }
    } catch {
      toast.error('Erro de conexão. Verifique sua internet e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Formulário de contato"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-panel border border-line bg-surface shadow-float animate-rise">

        {showThankYou ? (
          /* Tela de obrigado */
          <div className="flex flex-col items-center justify-center gap-3 px-8 py-14 text-center">
            <div className="mb-1 grid h-12 w-12 place-items-center rounded-full bg-positive/10">
              <CheckCircle className="h-6 w-6 text-positive" strokeWidth={1.75} />
            </div>
            <h2 className="text-h3 text-fg">
              Obrigado pela mensagem!
            </h2>
            <p className="max-w-xs text-sm leading-6 text-fg-2">
              Recebemos sua mensagem e retornaremos em breve. Até logo!
            </p>
            <button
              onClick={onClose}
              className={`${buttonClasses('secondary', 'sm')} mt-3`}
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
              <div>
                <h2 className="text-h4 text-fg">
                  Fale com a comunidade
                </h2>
                <p className="mt-0.5 text-meta text-fg-3">
                  Dúvidas, sugestões ou ideias? Estamos aqui
                </p>
              </div>
              <button
                onClick={onClose}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-control text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                aria-label="Fechar modal"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </button>
            </div>

            {/* Form */}
            <div className="px-6 py-5">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="modal-name" className={labelClasses}>Nome</label>
                    <input
                      id="modal-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      className={inputClass(!!errors.name)}
                    />
                    {errors.name && (
                      <span className={fieldErrorClasses}>{errors.name}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="modal-email" className={labelClasses}>Email</label>
                    <input
                      id="modal-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Seu email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className={inputClass(!!errors.email)}
                    />
                    {errors.email && (
                      <span className={fieldErrorClasses}>{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="modal-subject" className={labelClasses}>Assunto</label>
                  <input
                    id="modal-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Sobre o que você quer falar"
                    aria-invalid={!!errors.subject}
                    className={inputClass(!!errors.subject)}
                  />
                  {errors.subject && (
                    <span className={fieldErrorClasses}>{errors.subject}</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="modal-message" className={labelClasses}>Mensagem</label>
                  <textarea
                    id="modal-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Conte sua mensagem aqui"
                    rows={4}
                    aria-invalid={!!errors.message}
                    className={inputClass(!!errors.message) + ' h-auto resize-none py-3'}
                  />
                  {errors.message && (
                    <span className={fieldErrorClasses}>{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`${buttonClasses('primary', 'md')} mt-1 w-full`}
                >
                  {isLoading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensagem
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
