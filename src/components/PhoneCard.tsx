'use client';

import { Phone } from '@/data/phones';
import { Star, Battery, Camera, Monitor, Zap } from 'lucide-react';

interface PhoneCardProps {
  phone: Phone;
}

export function PhoneCard({ phone }: PhoneCardProps) {
  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-lg text-gray-900">{phone.name}</h3>
          <p className="text-sm text-gray-600">{phone.brand}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-blue-600">{formatPrice(phone.price)}</div>
          <div className="flex items-center gap-1 mt-1">
            {renderStars(phone.rating)}
            <span className="text-sm text-gray-500 ml-1">({phone.reviews})</span>
          </div>
        </div>
      </div>

      {/* Key Specs */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Monitor className="w-4 h-4 text-gray-500" />
          <span className="text-gray-700">{phone.specs.display}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Camera className="w-4 h-4 text-gray-500" />
          <span className="text-gray-700">{phone.specs.camera.rear}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Battery className="w-4 h-4 text-gray-500" />
          <span className="text-gray-700">{phone.specs.battery}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Zap className="w-4 h-4 text-gray-500" />
          <span className="text-gray-700">{phone.specs.charging}</span>
        </div>
      </div>

      {/* Key Features */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {phone.specs.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {feature}
            </span>
          ))}
          {phone.specs.features.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{phone.specs.features.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Availability */}
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${
          phone.availability === 'In Stock' ? 'text-green-600' : 'text-red-600'
        }`}>
          {phone.availability}
        </span>
        <span className="text-xs text-gray-500 capitalize">
          {phone.category.replace('-', ' ')}
        </span>
      </div>
    </div>
  );
}
