import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { labitos } from '@/lib/data';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return labitos.map((labito) => ({
    slug: labito.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const labito = labitos.find((p) => p.slug === slug);

  if (!labito) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  return {
    title: labito.title,
    description: labito.description,
    openGraph: {
      title: labito.title,
      description: labito.description,
      images: [labito.image],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: labito.title,
      description: labito.description,
      images: [labito.image],
    },
  };
}

export default async function labitoDetailPage({ params }: Props) {
  const { slug } = await params;
  const labito = labitos.find((p) => p.slug === slug);

  if (!labito) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 bg-white min-h-screen">
      <Link
        href="/projects"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        &lt; Volver a Proyectos
      </Link>

      <article className="bg-white">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {labito.title}
        </h1>
        <div className="relative w-full h-[400px] mb-8 rounded-lg overflow-hidden bg-gray-200">
          <Image
            src={labito.image}
            alt={labito.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>
        <p className="text-lg text-gray-700 mb-6">{labito.description}</p>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Tecnologías Utilizadas
          </h2>
          <div className="flex flex-wrap gap-2">
            {labito.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {labito.demoUrl && (
            <a
              href={labito.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Ver Demo
            </a>
          )}
          {labito.githubUrl && (
            <a
              href={labito.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
            >
              Ver Código
            </a>
          )}
        </div>
      </article>
    </div>
  );
}