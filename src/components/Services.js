import React from 'react';
import { Settings, Heart, TrendingUp, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: Settings,
      title: 'Обслуговування ровера',
      description: 'Професійне технічне обслуговування та ремонт велосипедів будь-якої складності. Гарантія якості.',
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 2,
      icon: Heart,
      title: 'Оформлення подарунків',
      description: 'Створимо незабутній подарунок для ваших близьких. Подарункові сертифікати та оформлення.',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      id: 3,
      icon: TrendingUp,
      title: 'Високий застосунок',
      description: 'Сучасний мобільний застосунок для зручного бронювання та управління орендою велосипедів.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 4,
      icon: Zap,
      title: 'Інструктаж та старт',
      description: 'Детальний інструктаж з безпеки та правил дорожнього руху. Допоможемо почати вашу велоподорож.',
      color: 'bg-yellow-100 text-yellow-600'
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Послуги
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div key={service.id} className="card hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <button className="mt-4 text-brand-green font-medium hover:text-brand-green-dark transition-colors">
                      Детальніше →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <a href="#contact" className="btn-primary">
            Замовити послугу
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;