

export default function Features({ 
  title, 
  items 
}: {
  title: string;
  items: {
    title: string;
    description: string;
    icon: string;
  }[];
}) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900">{title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 mb-6 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-purple-600 font-bold">{item.icon}</span>
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
