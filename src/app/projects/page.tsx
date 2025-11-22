import { Metadata } from 'next';
import { labitos } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Explora mi colección de proyectos de desarrollo web y aplicaciones',
  openGraph: {
    title: 'Proyectos – Portafolio',
    description: 'Explora mi colección de proyectos de desarrollo web',
    images: ['/og-labitos.jpg'],
  },
};

export default function labitosPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Mis Proyectos</h1>
      <p className="text-lg text-gray-600 mb-12">
        Una colección de proyectos en los que he trabajado
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {labitos.map((labitos) => (
          <ProjectCard key={labitos.slug} labito={labitos} />
        ))}
      </div>
    </div>
  );
}