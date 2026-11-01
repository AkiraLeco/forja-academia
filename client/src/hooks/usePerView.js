import { useEffect, useState } from 'react';

const calc = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 700 ? 2 : 1);

export default function usePerView() {
  const [perView, setPerView] = useState(calc);
  useEffect(() => {
    const onResize = () => setPerView(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return perView;
}
