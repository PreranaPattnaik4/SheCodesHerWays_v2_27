import { brand } from '@/lib/brand';
import React from 'react';
import Link from 'next/link';
import LogoIcon from './logo-icon';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2 shrink-0 whitespace-nowrap" aria-label={`${brand.name} homepage`}>
    <LogoIcon className="text-primary shrink-0"/>
    <span className="font-headline text-xl font-bold text-foreground whitespace-nowrap">
      {brand.name}
    </span>
  </Link>
);

export default Logo;
