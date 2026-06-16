import {
  type RouteConfig,
  index,
  route,
  prefix,
} from "@react-router/dev/routes"

export default [
  index("routes/home.tsx"),
  ...prefix("bill", [
    index("routes/bill/bill.index.tsx"),
    route("new", "routes/bill/bill.new.tsx"),
    route(":id", "routes/bill/bill.$id.tsx"),
  ]),
  route("*", "routes/404.tsx"),
] satisfies RouteConfig
