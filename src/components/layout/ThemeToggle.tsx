import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative grid place-items-center h-9 w-9 rounded-control text-fg-2 transition-colors hover:bg-raised hover:text-fg"
      aria-label={isDark ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
    >
      <Moon
        strokeWidth={1.75}
        className={`col-start-1 row-start-1 h-[18px] w-[18px] transition-[opacity,transform] duration-200 ${
          isDark ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-45'
        }`}
      />
      <Sun
        strokeWidth={1.75}
        className={`col-start-1 row-start-1 h-[18px] w-[18px] transition-[opacity,transform] duration-200 ${
          isDark ? 'opacity-0 rotate-45' : 'opacity-100 rotate-0'
        }`}
      />
    </button>
  );
}
