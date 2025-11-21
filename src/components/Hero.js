import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-gray-900">
        <div className="absolute inset-0 bg-hero-pattern"></div>
        <img 
          src="/images/hero-bg.jpg" 
          alt="Велосипеди" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      
      <div className="relative z-10 text-center text-white px-4">
        <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">BC</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          ВЕЛО ЦЕНТР
        </h1>
        
        <p className="text-xl md:text-2xl mb-2 text-gray-200">
          ЗАПОРІЖЖЯ
        </p>
        
        <div className="mt-12">
          <a href="#services" className="btn-primary text-lg px-12 py-4">
            Забронювати
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;