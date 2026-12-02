import React from 'react';
import FeaturedWorks from './FeaturedWorks';

export default function Works() {
  return (
    <div className="pt-12">
      <div className="max-w-4xl mx-auto px-6 pt-16 text-center space-y-2">
        <h1 className="text-4xl font-black text-foreground tracking-tight">
          Selected Work
        </h1>
        <p className="text-muted-foreground text-base max-w-lg mx-auto">
          Open-source builds, live products and client case studies. Client work is described without exposing private code.
        </p>
      </div>
      <FeaturedWorks />
    </div>
  );
}
