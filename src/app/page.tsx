import Image from 'next/image';
import Link from 'next/link';
import { labitos, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredlabitos = labitos.filter((p) => p.featured);

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Hero Section */}
      <section className="text-center mb-20 bg-white p-8 rounded-lg">
        <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
          <Image
            src={personalInfo.avatar}
            alt={personalInfo.name}
            fill
            className="rounded-full object-cover"
            priority
            sizes="128px"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          {personalInfo.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-6">
          {personalInfo.title}
        </p>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
          {personalInfo.description}
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/projects"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Ver Proyectos
          </Link>
          <Link
            href="/about"
            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
          >
            Sobre Mí
          </Link>
        </div>
      </section>
      {/* Featured labitos */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Proyectos Destacados
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredlabitos.map((labito) => (
            <ProjectCard key={labito.slug} labito={labito} />
          ))}
        </div>
      </section>
    </div>
  );
}