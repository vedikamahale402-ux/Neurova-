import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onSignInClick: () => void;
}

export function Header({ onSignInClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-purple-100/95 to-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              StrokeAware
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-purple-900 hover:text-purple-600 transition-colors">
              Home
            </a>
            <a href="#courses" className="text-purple-900 hover:text-purple-600 transition-colors">
              Courses
            </a>
            <a href="#resources" className="text-purple-900 hover:text-purple-600 transition-colors">
              Resources
            </a>
            <a href="#about" className="text-purple-900 hover:text-purple-600 transition-colors">
              About
            </a>
          </nav>

          {/* Sign In Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onSignInClick}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-md hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
            >
              Sign In
            </button>
            
            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-purple-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top">
            <nav className="flex flex-col space-y-3">
              <a href="#home" className="text-purple-900 hover:text-purple-600 transition-colors">
                Home
              </a>
              <a href="#courses" className="text-purple-900 hover:text-purple-600 transition-colors">
                Courses
              </a>
              <a href="#resources" className="text-purple-900 hover:text-purple-600 transition-colors">
                Resources
              </a>
              <a href="#about" className="text-purple-900 hover:text-purple-600 transition-colors">
                About
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
