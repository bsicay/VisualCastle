/** Torre de Visual Castle, trazada del logotipo. Toma el color del texto. */
export function CastleMark({ className, title }) {
  return (
    <svg
      className={className}
      viewBox="121 0 1185 1185"
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d="M260 0h148l62 108h64V0h134v108h90V0h134v108h66l60-108h149l-135 243H393z" />
      <path d="M394 261h638v924l-140-162V408H535v615l-141 162z" />
    </svg>
  );
}
