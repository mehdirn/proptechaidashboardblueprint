import React from "react";
import { PropertyCard } from "./PropertyCard";
import { mockProperties } from "../data/mockData";

export const PropertyList: React.FC = () => {
  return (
    <div className='w-full max-w-6xl mx-auto px-4 py-8'>
      <div className='flex items-center justify-between mb-6' dir='rtl'>
        <h2 className='text-lg md:text-xl font-black text-zinc-950 dark:text-white'>
          فایل‌های پیشنهادی هوش مصنوعی بر اساس دیتای روز
        </h2>
        <span className='text-xs md:text-sm text-zinc-500 dark:text-zinc-400'>
          به‌روزرسانی: لحظاتی پیش
        </span>
      </div>

      {/* گرید سیستم کاملا ریسپانسیو */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {mockProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};
