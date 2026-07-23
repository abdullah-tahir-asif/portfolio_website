import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initMobileScrollAnimations() {
  // Only execute on mobile / tablet screens (<= 1024px)
  if (window.innerWidth > 1024) return;

  const ctx = gsap.context(() => {
    // 1. About section entrance animation
    const aboutMe = document.querySelector(".about-me");
    if (aboutMe) {
      gsap.fromTo(
        aboutMe,
        { opacity: 0, y: 40, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: aboutMe,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // 2. What I Do cards animation
    const whatBoxes = document.querySelectorAll(".what-content");
    if (whatBoxes.length > 0) {
      gsap.fromTo(
        whatBoxes,
        { opacity: 0, y: 35, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".what-box-in",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // 3. Career experience boxes animation
    const careerBoxes = document.querySelectorAll(".career-info-box");
    if (careerBoxes.length > 0) {
      gsap.fromTo(
        careerBoxes,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".career-info",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // 4. Tech stack icons float animation
    const techItems = document.querySelectorAll(".techstack-item");
    if (techItems.length > 0) {
      gsap.fromTo(
        techItems,
        { opacity: 0, scale: 0.75, y: 25 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.035,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: ".techstack-pyramid",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // 5. Work section project carousel cards animation
    const workBoxes = document.querySelectorAll(".work-box");
    if (workBoxes.length > 0) {
      gsap.fromTo(
        workBoxes,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".work-flex",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // 6. Contact section entrance animation
    const contactSection = document.querySelector(".contact-section");
    if (contactSection) {
      gsap.fromTo(
        contactSection,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contactSection,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  });

  return ctx;
}
