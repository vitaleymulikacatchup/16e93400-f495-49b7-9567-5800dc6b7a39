import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="text-center mb-12">
          <div className="inline-block bg-white text-gray-900 px-6 py-3 rounded-lg mb-6">
            <p className="text-sm">
              Ми - офіційні дилери та партнери провідних брендів велосипедів у світі
            </p>
          </div>
          
          <a href="#booking" className="btn-primary">
            Забронювати
          </a>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <h3 className="text-xl font-bold text-center mb-8">Контакти</h3>
          
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Phone className="w-5 h-5 text-brand-green" />
              <span>+38 (061) 123-45-67</span>
            </div>
            
            <div className="flex items-center justify-center space-x-2">
              <Mail className="w-5 h-5 text-brand-green" />
              <span>info@velocentr.zp.ua</span>
            </div>
            
            <div className="flex items-center justify-center space-x-2">
              <MapPin className="w-5 h-5 text-brand-green" />
              <span>вул. Соборний проспект, 123, Запоріжжя</span>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4 mt-8">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
          
          <div className="text-center mt-8 pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-sm">
              Поділитися з нами!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;