import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      id: 1,
      name: 'Schwinn Tandem',
      price: '2 год/хвилина',
      duration: '2 год хвилина',
      features: [
        'Двомісний велосипед',
        'Шолом в комплекті',
        'Страхування',
        'Технічна підтримка'
      ],
      popular: false
    },
    {
      id: 2,
      name: 'Schwinn S1',
      price: '1 год/хвилина',
      duration: '1 год хвилина',
      features: [
        'Одномісний велосипед',
        'Шолом в комплекті',
        'Страхування',
        'GPS трекер'
      ],
      popular: true
    },
    {
      id: 3,
      name: 'Nova Bi-1',
      price: '30 хв/година',
      duration: '30 хв година',
      features: [
        'Електровелосипед',
        'Швидка зарядка',
        'Шолом в комплекті',
        'Преміум сервіс'
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Прокатні велосипеди
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {plans.map((plan) => (
            <div key={plan.id} className={`card relative ${plan.popular ? 'ring-2 ring-brand-green' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-brand-green text-white px-4 py-1 rounded-full text-sm font-medium">
                    Популярний
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <div className="text-3xl font-bold text-brand-green mb-1">{plan.price}</div>
                <p className="text-gray-600 text-sm">{plan.duration}</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <Check className="w-5 h-5 text-brand-green mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                plan.popular 
                  ? 'bg-brand-green text-white hover:bg-brand-green-dark' 
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}>
                Забронювати
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;