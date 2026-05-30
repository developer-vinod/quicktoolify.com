import Image from 'next/image'

export default function ToolDescription({ 
  title, 
  description, 
  points, 
  ctaText, 
  image,
  reverse = false 
}: {
  title: string;
  description: string;
  points: string[];
  ctaText: string;
  image: { src: string; alt: string };
  reverse?: boolean;
}) {
  return (
    <section className={`py-20 bg-white ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">{title}</h2>
            <p className="text-lg mb-8 text-gray-600">{description}</p>
            
            <ul className="space-y-4 mb-8">
              {points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 mr-3">
                    <svg className="w-full h-full text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            
            <button className="px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition duration-300">
              {ctaText}
            </button>
          </div>
          
          <div className="md:w-1/2">
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
