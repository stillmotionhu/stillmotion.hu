export const useNavbar = () =>
  useState<NavbarState>("navbar", () => ({
    isOpen: false,
    shouldFillBackground: true,
  }));
