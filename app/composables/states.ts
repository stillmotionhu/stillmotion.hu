export const useLoader = () =>
  useState<LoaderState>("loader", () => ({
    shouldSlideUp: true,
    hasAnimationEnded: false,
  }));

export const useNavbar = () =>
  useState<NavbarState>("navbar", () => ({
    isOpen: false,
    shouldFillBackground: true,
  }));
