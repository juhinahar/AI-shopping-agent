'use client';

import { Phone } from '@/data/phones';
import { Star, Battery, Camera, Monitor, Zap, Cpu, HardDrive } from 'lucide-react';

interface ComparisonViewProps {
  phones: Phone[];
}

export function ComparisonView({ phones }: ComparisonViewProps) {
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

  if (phones.length === 0) return null;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h4 className="font-semibold text-lg text-gray-900 mb-4">Phone Comparison</h4>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left p-2 font-medium text-gray-700">Specification</th>
              {phones.map((phone) => (
                <th key={phone.id} className="text-center p-2 font-medium text-gray-700 min-w-[200px]">
                  <div>
                    <div className="font-semibold">{phone.name}</div>
                    <div className="text-sm text-gray-600">{phone.brand}</div>
                    <div className="text-lg font-bold text-blue-600 mt-1">{formatPrice(phone.price)}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Rating */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700">Rating</td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center">
                  <div className="flex items-center justify-center gap-1">
                    {renderStars(phone.rating)}
                    <span className="text-sm text-gray-600 ml-1">({phone.reviews})</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Display */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                Display
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.display}
                </td>
              ))}
            </tr>

            {/* Processor */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Processor
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.processor}
                </td>
              ))}
            </tr>

            {/* RAM & Storage */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                RAM & Storage
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.ram} / {phone.specs.storage}
                </td>
              ))}
            </tr>

            {/* Camera */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Camera
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm">
                  <div className="text-gray-900">{phone.specs.camera.rear}</div>
                  <div className="text-xs text-gray-500 mt-1">{phone.specs.camera.front}</div>
                </td>
              ))}
            </tr>

            {/* Battery */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <Battery className="w-4 h-4" />
                Battery
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.battery}
                </td>
              ))}
            </tr>

            {/* Charging */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Charging
              </td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.charging}
                </td>
              ))}
            </tr>

            {/* Weight */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700">Weight</td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.weight}
                </td>
              ))}
            </tr>

            {/* OS */}
            <tr className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700">Operating System</td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center text-sm text-gray-900">
                  {phone.specs.os}
                </td>
              ))}
            </tr>

            {/* Key Features */}
            <tr>
              <td className="p-2 font-medium text-gray-700">Key Features</td>
              {phones.map((phone) => (
                <td key={phone.id} className="p-2 text-center">
                  <div className="flex flex-wrap gap-1 justify-center">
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
                        +{phone.specs.features.length - 3}
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
