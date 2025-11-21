import React from 'react';
import { Star, MapPin } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      image: '/images/review1.jpg',
      text: 'Чудовий сервіс! Велосипеди в відмінному стані, персонал дуже привітний та професійний. Обов\'язково повернемося ще!',
      author: 'Олександр К.',
      rating: 5,
      location: 'Запоріжжя'
    },
    {
      id: 2,
      image: '/images/review2.jpg',
      text: 'Прекрасно провели час! Велосипеди якісні, ціни адекватні. Дуже задоволені обслуговуванням та якістю послуг.',
      author: 'Марина С.',
      rating: 5,
      location: 'Запоріжжя'
    },
    {
      id: 3,
      image: '/images/review3.jpg',
      text: 'Відмінне місце для активного відпочинку! Великий вибір велосипедів, все в ідеальному стані. Рекомендую всім!',
      author: 'Дмитро П.',
      rating: 5,
      location: 'Запоріжжя'
    }
  ];

  return (
    <section id="reviews" className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Відгуки
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="card text-center">
              <img 
                src={review.image} 
                alt={`Відгук ${review.author}`}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              
              <div className="flex justify-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {review.text}
              </p>
              
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{review.author}</p>
                <div className="flex items-center justify-center mt-1 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-brand-green rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;