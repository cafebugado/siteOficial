// Classes compartilhadas de controles — Café Bugado
// Um só lugar para botões e campos, para que todas as telas usem as mesmas medidas.

export type ControlVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ControlSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap select-none ' +
  'transition-[background-color,border-color,color,scale] active:scale-[0.98] ' +
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 no-underline';

const variants: Record<ControlVariant, string> = {
  primary: 'bg-accent text-white shadow-inset-top hover:bg-accent-hover',
  secondary: 'bg-raised text-fg border border-line hover:border-line-strong',
  outline: 'bg-transparent text-fg border border-line-strong hover:bg-raised',
  ghost: 'bg-transparent text-fg-2 hover:bg-raised hover:text-fg',
  danger: 'bg-negative text-white hover:bg-negative/90',
};

const sizes: Record<ControlSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-button',
  lg: 'h-12 px-6 text-base',
};

export function buttonClasses(variant: ControlVariant = 'primary', size: ControlSize = 'md') {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export function fieldClasses(hasError = false) {
  return (
    'w-full h-11 px-3.5 rounded-control bg-surface border text-fg text-body placeholder:text-fg-3 ' +
    'transition-[border-color,box-shadow] focus:outline-hidden focus-visible:outline-hidden ' +
    (hasError
      ? 'border-negative focus:ring-2 focus:ring-negative/25'
      : 'border-line-strong hover:border-fg/25 focus:border-accent-ink focus:ring-2 focus:ring-accent/20')
  );
}

export const labelClasses = 'text-label text-fg-2';
export const fieldErrorClasses = 'text-meta text-negative';
