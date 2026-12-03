'use client';

import { useEffect } from 'react';

// The colonial page narrows its list with CSS on :target (#power-spain,
// #country-jamaica), which needs no JavaScript on a direct load. A client-side
// navigation from another page sets the hash with history.pushState, which does
// not update :target, so repeat the hash as a fragment navigation once mounted.
export function ColonialTarget() {
  useEffect(() => {
    const { hash } = window.location;
    if (hash.length > 1) window.location.replace(hash);
  }, []);
  return null;
}
