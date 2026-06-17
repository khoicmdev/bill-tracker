import { type RouteConfig, route, prefix } from "@react-router/dev/routes"

export default [
  route("", "routes/home.tsx", [
    ...prefix("bill", [
      route("", "routes/bill/bill.new.tsx"),
      route(":id", "routes/bill/bill.$id.tsx"),
    ]),
  ]),
  route("*", "routes/404.tsx"),
] satisfies RouteConfig
