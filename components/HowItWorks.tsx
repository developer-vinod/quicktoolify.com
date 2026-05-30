

export default function HowItWorks({ 
  title, 
  steps 
}: {
  title: string;
  steps: {
    title: string;
    description: string;
    number: string;
  }[];
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900">{title}</h2>
        
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-full h-px bg-gray-200 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-8 text-center transform transition-all duration-300 hover:scale-105"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 text-white text-xl font-bold mb-6">
                  {step.number}
                </div>
                
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
