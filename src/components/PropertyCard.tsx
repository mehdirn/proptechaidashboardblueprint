import React from "react";
import type { Property } from "../types";

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className='bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col h-full'>
      {/* تصویر ملک */}
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-zinc-100'>
        <img
          src={property.image}
          alt={property.title}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          loading='lazy'
        />
        <span className='absolute top-3 right-3 bg-zinc-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg font-medium'>
          {property.type}
        </span>
      </div>

      {/* اطلاعات ملک */}
      <div
        className='p-4 flex flex-col flex-1 justify-between text-right'
        dir='rtl'
      >
        <div>
          <h3 className='font-bold text-zinc-900 dark:text-zinc-100 text-sm md:text-base line-clamp-2 mb-2'>
            {property.title}
          </h3>
          <p className='text-xs text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-1'>
            📍 {property.location}
          </p>

          {/* ویژگی‌ها / تگ‌ها */}
          <div className='flex flex-wrap gap-1.5 mb-4'>
            {property.features.map((feature, i) => (
              <span
                key={i}
                className='text-[11px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-md'
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* بخش قیمت */}
        <div className='pt-3 border-t border-zinc-100 dark:border-zinc-800'>
          <div className='text-xs text-zinc-400 dark:text-zinc-500'>
            ارزش کل ملک:
          </div>
          <div className='font-black text-zinc-900 dark:text-zinc-100 text-base mt-0.5'>
            {property.price}
          </div>
          {property.rent && (
            <div className='text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-0.5'>
              {property.rent}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
