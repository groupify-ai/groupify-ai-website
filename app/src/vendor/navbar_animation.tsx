import { ReactNode, useEffect, useRef, useState } from "react";

const NavbarAnimation = (props: { children: ReactNode }) => {
  const [show, setShow] = useState(true);
  const [isTop, setIsTop] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const controlNavbar = () => {
    if (typeof window !== "undefined") {
      if (window.scrollY === 0) setIsTop(true);
      else setIsTop(false);

      if (window.scrollY > lastScrollY) {
        setShow(true);
      } else {
        setShow(false);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar);
      return () => {
        window.removeEventListener("scroll", controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <>
      {props.children}
      {!isTop && (
        <div
          className={`${
            show ? "animate-slide-up" : "animate-slide-down"
          }  z-50 fixed top-0 w-full outline outline-1 outline-gray-200`}
        >
          {props.children}
        </div>
      )}
    </>
  );
};

export { NavbarAnimation };
