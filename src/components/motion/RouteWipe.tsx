'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';

/** A sky panel lifts off each new page. Never plays on the first load. */
export function RouteWipe() {
  const pathname = usePathname();
  const [previous, setPrevious] = useState(pathname);
  const [visits, setVisits] = useState(0);

  if (previous !== pathname) {
    setPrevious(pathname);
    setVisits(visits + 1);
  }

  return visits > 0 ? (
    <div key={visits} aria-hidden="true" className="route-wipe" />
  ) : null;
}
