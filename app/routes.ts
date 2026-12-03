import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { PAGES } from "./site";

export default PAGES.map((p) =>
  p.path === "/" ? index(p.file) : route(p.path.slice(1), p.file),
) satisfies RouteConfig;
