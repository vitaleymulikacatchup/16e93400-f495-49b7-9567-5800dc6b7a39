import React from 'react';

const Discounts = () => {
  const discounts = [
    {
      id: 1,
      title: 'Прокат велосипедів на вихідних (П\'ятниця)',
      discount: '-40%',
      color: 'bg-red-500'
    },
    {
      id: 2,
      title: 'Безкоштовний ремонт студентського велосипеду',
      discount: '-40%',
      color: 'bg-blue-500'
    },
    {
      id: 3,
      title: 'Безкоштовний прокат на велосипедних стежках',
      discount: '-15%',
      color: 'bg-green-500'
    },
    {
      id: 4,
      title: 'Відвідини на УЗД',
      discount: '-10%',
      color: 'bg-purple-500'
    },
    {
      id: 5,
      title: 'Пенсіонерам та воїнам',
      discount: '-5%',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Знижки є!
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {discounts.map((discount) => (
            <div key={discount.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="text-center">
                <div className={`inline-block ${discount.color} text-white text-2xl font-bold py-2 px-4 rounded-lg mb-4`}>
                  {discount.discount}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {discount.title}
                </h3>
                <button className="text-brand-green font-medium hover:text-brand-green-dark transition-colors">
                  Детальніше →
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-gray-700 mb-6">
            <span className="text-brand-green font-bold">Знижка -10%</span> всім...
          </p>
          <a href="#contact" className="btn-primary">
            Забронювати
          </a>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
            Додаткові послуги
          </h3>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Безкоштовні</h4>
              <p className="text-gray-600 text-sm">Консультації</p>
              <p className="text-gray-600 text-sm">Шоломи</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Велосипеди</h4>
              <p className="text-gray-600 text-sm">Міські</p>
              <p className="text-gray-600 text-sm">Мандрівні</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Тури</h4>
              <p className="text-gray-600 text-sm">Екскурсії для дітей</p>
              <p className="text-gray-600 text-sm">Дорослі</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Велосипеди</h4>
              <p className="text-gray-600 text-sm">Електричні</p>
              <p className="text-gray-600 text-sm">Міжнародні бренди</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <a href="#services" className="btn-primary">
              Дізнатися більше
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discounts;