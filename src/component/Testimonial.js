// components/Testimonials.js
import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "James Anderson",
    role: "Collector",
    quote: "The craftsmanship on the Chrono-Series is unparalleled. It feels substantial yet elegant on the wrist.",
    image: "/images/user1.jpg" // Place in public/images/
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    quote: "Fast shipping and the packaging was luxury-grade. The sapphire glass is incredibly clear.",
    image: "/images/user2.jpg"
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Watch Enthusiast",
    quote: "A perfect daily driver. The automatic movement is accurate and the power reserve is impressive.",
    image: "/images/user3.jpg"
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 uppercase">
            What Our Owners Say
          </h2>
          <div className="mt-2 h-1 w-12 bg-gold-500 mx-auto"></div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="p-8 border border-gray-100 rounded-sm bg-gray-50 transition-all hover:shadow-md"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Elegant Quote Icon */}
                  <span className="text-4xl text-gray-300 font-serif leading-none">“</span>
                  <p className="text-gray-600 font-light leading-relaxed italic mb-6">
                    {t.quote}
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* User Avatar */}
                  <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
                    {/* If you have images, use Next/Image here */}
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center text-xs text-white">
                      {t.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                      {t.name}
                    </h4>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;