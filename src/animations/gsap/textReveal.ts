import gsap from 'gsap';

export const textReveal = (element: HTMLElement | null, delay = 0) => {
  if (!element) return;
  
  const words = element.textContent?.split(' ') || [];
  element.innerHTML = words
    .map(word => `<span class="inline-block opacity-0">${word}</span>`)
    .join(' ');
  
  const spans = element.querySelectorAll('span');
  
  gsap.to(spans, {
    opacity: 1,
    duration: 0.6,
    stagger: 0.05,
    delay,
    ease: 'power2.out',
  });
};

export const staggerText = (elements: NodeListOf<Element> | Element[], delay = 0) => {
  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      delay,
      ease: 'power2.out',
    }
  );
};
