import Contact from '../components/home/Contact';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function ContactPage() {
  useDocumentTitle('Contato');

  return (
    <div className="pt-16">
      <Contact />
    </div>
  );
}
