import Hero from './Hero.jsx';
import FeaturedVideos from './FeaturedVideos.jsx';

// Home da cobertura: Banner → Destaques da cobertura (4 vídeos: um grande e três menores).
// A seção de Apoiadores foi retirada a pedido (04/12/2026); a lista "supporters" de content.js continua
// valendo para os avisos (rodapé, "Sobre o vídeo", selo de patrocinado).
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedVideos />
    </>
  );
}
