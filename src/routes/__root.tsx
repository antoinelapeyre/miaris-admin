import { Outlet } from "@tanstack/react-router";

export const Route = new Route("root", {
  component: () => <Outlet />,
});