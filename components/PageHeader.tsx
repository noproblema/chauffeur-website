import Image from 'next/image';

interface PageHeaderProps {
  title: string;
  description?: string;
  backgroundImage?: string;
}

export default function PageHeader({
  title,
  description,
  backgroundImage = '/mozambique-coast.jpg',
}: PageHeaderProps) {
  return (
    <section className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-navy/70" />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl text-white font-bold mb-4 leading-tight drop-shadow-lg">
          {title}
        </h1>
        {description && (
          <p className="text-lg md:text-xl text-brand-sand font-light max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
