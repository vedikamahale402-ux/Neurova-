import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export function HeroSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for your interest! We'll send information to ${email}`);
    setEmail('');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with medical images */}
      <div className="absolute inset-0 z-0">
        <div className="grid grid-cols-4 md:grid-cols-6 gap-2 opacity-20 transform rotate-[-15deg] scale-150">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] rounded-lg overflow-hidden bg-gradient-to-br from-purple-200 to-blue-200"
            >
              <img
                src="https://images.unsplash.com/photo-1725689587796-af783f04c0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMG1lZGljYWwlMjBzdHVkZW50fGVufDF8fHx8MTc2NzgwODI1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-purple-900 mb-6">
          Comprehensive Stroke
          <br />
          Awareness Education
        </h2>
        <p className="text-xl md:text-2xl text-purple-700 mb-4">
          Unlimited courses, resources, and more
        </p>
        <p className="text-lg text-purple-600 mb-8">
          Learn to recognize and respond to stroke emergencies
        </p>

        {/* Email Form */}
        <div className="max-w-2xl mx-auto">
          <p className="text-purple-900 mb-4">
            Ready to learn? Enter your email to get started.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 rounded-md bg-white/90 backdrop-blur-sm border-2 border-purple-200 focus:border-purple-500 focus:outline-none text-purple-900 placeholder:text-purple-400"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-md hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg flex items-center justify-center gap-2 font-semibold"
            >
              Get Started
              <ChevronRight size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
