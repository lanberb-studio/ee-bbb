import type { FC } from "react";

/**
 * SVGを <use/> もしくは CSS で使用するために事前にHTMLに組み込んでおく。
 * Cloudflare上でSSRされ、クライアントでは再計算されないのでXSSの心配はない。
 */
const ICON_MODULES = import.meta.glob("../../assets/images/icons/*.svg", { query: "?raw", eager: true });
const FILTER_MODULES = import.meta.glob("../../assets/filters/*.svg", { query: "?raw", eager: true });

const ICONS = Object.values(ICON_MODULES).map((module) => (module as { default: string }).default);
const FILTERS = Object.values(FILTER_MODULES).map((module) => (module as { default: string }).default);

export const SvgResourceArea: FC = () => {
  return (
    <>
      {/* icons */}
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: For using SVG icons with <use> */}
      <div id="icons" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: ICONS.join("") }} />

      {/* filters */}
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: For using SVG filters within css */}
      <div id="filters" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: FILTERS.join("") }} />
    </>
  );
};
