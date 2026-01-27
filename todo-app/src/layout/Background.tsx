export function Background() {
  return (
    <div
      aria-hidden
      className="
        fixed inset-x-0 top-0
        h-75 sm:h-87.5
        bg-cover bg-center bg-no-repeat
        bg-[url('/bg-desktop-light.jpg')]
        dark:bg-[url('/bg-desktop-dark.jpg')]
      "
    />
  );
}
