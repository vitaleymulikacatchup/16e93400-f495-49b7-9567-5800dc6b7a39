import React from 'react';

const Partners = () => {
  const partners = [
    { id: 1, name: 'Trek', logo: '/images/trek-logo.png' },
    { id: 2, name: 'Schwinn', logo: '/images/schwinn-logo.png' },
    { id: 3, name: 'Specialized', logo: '/images/specialized-logo.png' },
    { id: 4, name: 'Giant', logo: '/images/giant-logo.png' }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <p className="text-center text-gray-600 mb-8">
          Офіційні дилери та партнери провідних брендів велосипедів у світі
        </p>
        
        <div className="flex justify-center items-center space-x-12 md:space-x-16 opacity-60">
          {partners.map((partner) => (
            <div key={partner.id} className="flex-shrink-0">
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="h-8 md:h-12 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;