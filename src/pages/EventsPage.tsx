import Events from '../components/home/Events';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function EventsPage() {
  useDocumentTitle('Eventos');

  return (
    <div className="min-h-screen pt-16">
      <Events />
    </div>
  );
}
