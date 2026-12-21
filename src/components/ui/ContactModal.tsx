import { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { buttonClasses } from './styles';
import ContactForm from './ContactForm';
import { useContactForm } from '../../lib/useContactForm';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [showThankYou, setShowThankYou] = useState(false);
  const contactForm = useContactForm(() => setShowThankYou(true));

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
              <ContactForm state={contactForm} idPrefix="modal" messageRows={4} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
