"use client"
import React from 'react';

type Service = {
  title: string;
  image: string;
  alt: string;
};

const services: Service[] = [
  {
    title: 'Air Freight',
    image: '/commercial-airplane-cargo-loading-at-airport.png',
    alt: 'Air freight services',
  },
  {
    title: 'Ground Transport',
    image: '/delivery-truck-on-highway-with-packages.png',
    alt: 'Ground transportation',
  },
  {
    title: 'Ocean Freight',
    image: '/cargo-ship-at-port-with-containers.png',
    alt: 'Ocean freight services',
  },
  {
    title: 'Express Delivery',
    image: '/delivery-person-holding-packages-smiling.png',
    alt: 'Package delivery service',
  },
  {
    title: 'Rail Transport',
    image: '/freight-train-carrying-cargo-containers.png',
    alt: 'Rail freight services',
  },
  {
    title: 'Local Delivery',
    image: '/delivery-van-in-urban-setting.png',
    alt: 'Local delivery services',
  },
  {
    title: 'Courier Services',
    image: '/motorcycle-courier-delivering-packages-in-city.png',
    alt: 'Fast courier services',
  },
  {
    title: 'Warehousing',
    image: '/warehouse-workers-handling-packages-and-boxes.png',
    alt: 'Warehouse and logistics',
  },
];

const ServicesCarousel: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      <div
        className="flex space-x-8 min-w-max animate-[scroll_40s_linear_infinite]"
        style={{
          animationName: 'scroll',
          animationDuration: '40s',
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        {[...services, ...services].map((service, idx) => (
          <div
            key={idx}
            className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0"
          >
            <img
              src={service.image}
              alt={service.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold text-lg">{service.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Inline keyframes for animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default ServicesCarousel;
