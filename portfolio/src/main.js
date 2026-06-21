import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// ---- Smooth scroll (Lenis) ----
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// ---- Nav link smooth-scroll ----
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.target);
    if (target) lenis.scrollTo(target, { offset: -20, duration: 1.2 });
  });
});

// ---- Active nav highlighting as you scroll ----
const sections = ['about', 'timeline', 'projects', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function setActive(id) {
  document.querySelectorAll('#hero-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.target === id);
  });
}

sections.forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => setActive(sec.id),
    onEnterBack: () => setActive(sec.id),
  });
});

// ---- Hero entrance ----
gsap.from('.profile-photo', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 0.1 });
gsap.from('.name, .role', { opacity: 0, y: 16, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.25 });
gsap.from('.socials a', { opacity: 0, y: 12, duration: 0.6, ease: 'power3.out', stagger: 0.06, delay: 0.4 });
gsap.from('.hero-nav a', { opacity: 0, x: 20, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.3 });

// ---- About reveal ----
gsap.from('.about-grid > *', {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  stagger: 0.15,
  scrollTrigger: { trigger: '.about', start: 'top 75%' },
});

// ---- Timeline node reveal (replaces ring animation) ----
document.querySelectorAll('.timeline-node').forEach((node, i) => {
  gsap.set(node, { scale: 0, opacity: 0 });

  gsap.to(node, {
    scale: 1,
    opacity: 1,
    duration: 0.8,
    ease: "back.out(1.7)",
    delay: i * 0.15,
    scrollTrigger: {
      trigger: '.career-timeline',
      start: 'top 65%',
    }
  });
});

// ---- Timeline node reveal ----
document.querySelectorAll('.timeline-node').forEach((node, i) => {
  gsap.set(node, { scale: 0.4, opacity: 0 });

  gsap.to(node, {
    scale: 1,
    opacity: 1,
    duration: 0.8,
    ease: "back.out(1.7)",
    delay: i * 0.15,
    scrollTrigger: {
      trigger: '.career-timeline',
      start: 'top 65%',
    }
  });
});

// ---- Timeline content reveal ----
document.querySelectorAll('.timeline-content').forEach((content, i) => {
  gsap.set(content, { opacity: 0, y: 20 });

  gsap.to(content, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.3 + i * 0.15,
    scrollTrigger: {
      trigger: '.career-timeline',
      start: 'top 65%',
    }
  });
});

// ---- Project cards stagger ----
gsap.from('.project-card', {
  y: 60,
  opacity: 0,
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.12,
  scrollTrigger: { trigger: '.project-grid', start: 'top 80%' },
});

// ---- Contact reveal ----
gsap.from('.contact > *', {
  y: 30,
  opacity: 0,
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.1,
  scrollTrigger: { trigger: '.contact', start: 'top 80%' },
});
