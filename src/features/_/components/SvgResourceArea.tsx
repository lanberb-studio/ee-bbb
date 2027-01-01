import type { FC } from "react";

/**
 * SVGを <use/> もしくは CSS で使用するために事前にHTMLに組み込んでおく。
 * Cloudflare上でSSRされ、クライアントでは再計算されないのでXSSの心配はない。
 */
const iconModules = import.meta.glob<string>("../../../assets/images/icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});
const filterModules = import.meta.glob<string>("../../../assets/filters/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const icons = Object.values(iconModules);
const filters = Object.values(filterModules);

export const SvgResourceArea: FC = () => {
  return (
    <>
      {/* icons */}
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: For using SVG icons with <use> */}
      <div id="icons" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: icons.join("") }} />

      {/* filters */}
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: For using SVG filters within css */}
      <div id="filters" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: filters.join("") }} />
    </>
  );
};
