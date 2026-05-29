export default function CTABanner({ 
  title, 
  ctaText 
}: {
  title: string;
  ctaText: string;
}) {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">{title}</h2>
        <button className="px-8 py-4 bg-white text-purple-600 font-medium rounded-lg shadow-lg hover:bg-gray-100 transition duration-300">
          {ctaText}
        </button>
      </div>
    </section>
  );
}
