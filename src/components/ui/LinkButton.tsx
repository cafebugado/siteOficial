import { ReactNode, AnchorHTMLAttributes } from 'react';
import { buttonClasses, ControlSize, ControlVariant } from './styles';

export type LinkButtonVariant = ControlVariant;
export type LinkButtonSize = ControlSize;

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkButtonVariant;
  size?: LinkButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
  external?: boolean;
}

export default function LinkButton({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  external = false,
  className = '',
  href,
  ...props
}: LinkButtonProps) {
  const widthClass = fullWidth ? 'w-full' : '';

  const externalProps = external
    ? {
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {};

  return (
    <a
      href={href}
      className={`${buttonClasses(variant, size)} ${widthClass} ${className}`}
      {...externalProps}
      {...props}
    >
      {children}
    </a>
  );
}
