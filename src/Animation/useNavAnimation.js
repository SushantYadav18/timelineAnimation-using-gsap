import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const useNavAnimation = () => {
  const tl = useRef(null);


  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })

  tl.current.to(".navitems", {
    right: 0,
    duration: 1,
    ease: "power2.out",
  });

  tl.current.from(".navitems h1", {
    opacity: 0,
    x: 150,
    duration: 0.7,
    stagger: 0.2,
  },);

}, []);

  const openMenu = () => tl.current.play();
  const closeMenu = () => tl.current.reverse();

  return { openMenu, closeMenu };
};

export default useNavAnimation;