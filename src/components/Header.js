import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4 px-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">BC</span>
            </div>
            <span className="text-xl font-bold text-gray-900">ВЕЛО ЦЕНТР</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-brand-green transition-colors">Головна</a>
            <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
            <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
            <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
          </nav>
          
          <div className="hidden md:block">
            <a href="#booking" className="btn-primary">Забронювати</a>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <nav className="flex flex-col space-y-4 py-4 px-4">
              <a href="#home" className="text-gray-700 hover:text-brand-green transition-colors">Головна</a>
              <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
              <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
              <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
              <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
              <a href="#booking" className="btn-primary mt-4">Забронювати</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;