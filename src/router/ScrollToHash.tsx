import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // setTimeout daje Reactowi czas na wyrenderowanie nowej strony
      const timer = setTimeout(() => {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);

        if (element) {
          // 1. Pobieramy obliczone style elementu docelowego
          const computedStyle = window.getComputedStyle(element);

          // 2. Wyciągamy 'scroll-margin-top' (zwraca np. "24px" lub "0px")
          const scrollMarginTop = computedStyle.scrollMarginTop;

          // 3. Konwertujemy na liczbę. Jeśli wynosi 0, dajemy domyślny offset (np. 80)
          const tailwindOffset = parseInt(scrollMarginTop, 10);
          const offset = tailwindOffset > 0 ? tailwindOffset : 80;

          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 150); // 150ms zazwyczaj wystarcza na wyrenderowanie DOM

      return () => clearTimeout(timer);
    }
  }, [pathname, hash]); // Reaguje na zmianę podstrony oraz hasha

  return null;
}
