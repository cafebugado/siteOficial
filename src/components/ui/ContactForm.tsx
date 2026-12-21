import { ArrowRight } from 'lucide-react';
import type { useContactForm } from '../../lib/useContactForm';
import { buttonClasses, fieldClasses, fieldErrorClasses, labelClasses } from './styles';
import Spinner from './Spinner';

// Campos do formulário de contato (página /contato e modal do rodapé). A lógica fica em useContactForm.
interface ContactFormProps {
  /** O retorno de useContactForm. */
  state: ReturnType<typeof useContactForm>;
  /** Prefixo dos ids dos campos (`{idPrefix}-name` etc.), para não repetir ids na mesma página. */
  idPrefix: string;
  /** Altura inicial da mensagem, em linhas. */
  messageRows: number;
}

export default function ContactForm({ state, idPrefix, messageRows }: ContactFormProps) {
  const { form, errors, isLoading, handleChange, handleSubmit } = state;
  const id = (field: keyof typeof form) => `${idPrefix}-${field}`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('name')} className={labelClasses}>Nome</label>
          <input
            id={id('name')}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Seu nome"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={fieldClasses(!!errors.name)}
          />
          {errors.name && (
            <span className={fieldErrorClasses}>{errors.name}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('email')} className={labelClasses}>Email</label>
          <input
            id={id('email')}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Seu email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={fieldClasses(!!errors.email)}
          />
          {errors.email && (
            <span className={fieldErrorClasses}>{errors.email}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={id('subject')} className={labelClasses}>Assunto</label>
        <input
          id={id('subject')}
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="Sobre o que você quer falar"
          aria-invalid={!!errors.subject}
          className={fieldClasses(!!errors.subject)}
        />
        {errors.subject && (
          <span className={fieldErrorClasses}>{errors.subject}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={id('message')} className={labelClasses}>Mensagem</label>
        <textarea
          id={id('message')}
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Conte sua mensagem aqui"
          rows={messageRows}
          aria-invalid={!!errors.message}
          className={fieldClasses(!!errors.message) + ' h-auto resize-none py-3'}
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
            <Spinner />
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
  );
}
