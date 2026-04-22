import gsap from 'gsap';

export const fadeInUp = (element: HTMLElement | null, delay = 0) => {
  if (!element) return;
  
  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay,
      ease: 'power3.out',
    }
  );
};

export const pageEnter = (elements: HTMLElement[]) => {
  const tl = gsap.timeline();
  
  tl.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    }
  );
  
  return tl;
};
