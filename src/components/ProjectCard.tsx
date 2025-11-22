import Image from 'next/image';
import Link from 'next/link';
import { Labito } from '@/types';

interface labitoCardProps {
  labito: Labito;
}

export default function labitoCard({ labito }: labitoCardProps) {
  return (
    <Link
      href={`/projects/${labito.slug}`}
      className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        {/* Imágenes con Lazy loading */}
        <Image
          src={labito.image}
          alt={labito.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {labito.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{labito.description}</p>
        <div className="flex flex-wrap gap-2">
          {labito.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
          {labito.technologies.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              +{labito.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
