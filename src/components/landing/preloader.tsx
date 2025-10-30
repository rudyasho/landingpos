'use client';

import { useState, useEffect } from 'react';
import { CoffeeBeanIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-1000',
        loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="relative">
        <CoffeeBeanIcon className="h-16 w-16 text-primary animate-float" />
      </div>
    </div>
  );
}
