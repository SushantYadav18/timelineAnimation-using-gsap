import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const useMainAnimation = () => {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // 1st: big name, letter by letter
    tl.from(".hero-letter", {
      y: 120,
      opacity: 0,
      duration: 0.6,
      stagger: 0.06,
      ease: "power3.out",
    });

    // 2nd: subtitle
    tl.from(".hero-sub", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    });

    // 3rd: paragraph starts slightly before the subtitle ends
    tl.from(".hero-text", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    }, "-=0.3");

    // 4th: button pops in
    tl.from(".hero-btn", {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    });
  }, { scope: container });

  return { container };
};

export default useMainAnimation;