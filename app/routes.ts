import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { ROUTES } from "./site";

// One route per page per language, all sharing the page's module.
export default ROUTES.map((r) =>
  r.path === "/" ? index(r.file) : route(r.path.slice(1), r.file, { id: `${r.lang}${r.path}` }),
) satisfies RouteConfig;
