import { OlacShare } from './OlacShare';

// Compartilhar o Radar da Bola, com os ícones de OlacShare.
export default function ShareBar() {
  return (
    <OlacShare
      url="https://radar.olacdev.com/"
      title="Radar da Bola: partidas ao vivo e cronograma dos jogos"
      className="container"
    />
  );
}
