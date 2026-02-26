import React from 'react';
import { CheckCircle2, MapPin, Zap, Calculator } from 'lucide-react';
import { whyUs } from '../data/mockData';

const iconMap = {
  CheckCircle2: CheckCircle2,
  MapPin: MapPin,
  Zap: Zap,
  Calculator: Calculator
};

export const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-bg-card">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6 text-brand-primary">
            PROČ SI VYBRAT PRÁVĚ NÁS?
          </h2>
          <p className="body-medium text-white max-w-3xl mx-auto">
            Důvěřujte odborníkům – přestavíme, opravíme, postavíme
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUs.map((item) => {
            const IconComponent = iconMap[item.icon];
            return (
              <div 
                key={item.id}
                className="text-center p-8 bg-bg-page border border-border-medium rounded-lg transition-all duration-300 hover:border-brand-primary hover:shadow-lg hover:shadow-brand-primary/10 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary/10 rounded-full mb-6">
                  <IconComponent className="text-brand-primary" size={32} />
                </div>
                <h3 className="heading-6 text-brand-primary mb-3">
                  {item.title}
                </h3>
                <p className="body-small text-text-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-brand-primary/10 border border-brand-primary rounded-lg px-8 py-6">
            <p className="heading-5 text-brand-primary">
              Ozvěte se nám ještě dnes!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
