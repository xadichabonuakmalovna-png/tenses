import gsap from 'gsap';

export const animateFormula = (container: HTMLElement | null) => {
  if (!container) return;
  
  const parts = container.querySelectorAll('.formula-part');
  
  const tl = gsap.timeline();
  
  tl.fromTo(
    parts,
    {
      opacity: 0,
      x: -20,
      scale: 0.95,
    },
    {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 0.6,
      stagger: 0.2,
      ease: 'back.out(1.2)',
    }
  );
  
  return tl;
};

export const highlightFormulaPart = (element: HTMLElement | null) => {
  if (!element) return;
  
  gsap.to(element, {
    scale: 1.05,
    backgroundColor: 'var(--accent)',
    color: '#ffffff',
    duration: 0.3,
    ease: 'power2.out',
    yoyo: true,
    repeat: 1,
  });
};
