import { createFileRoute } from "@tanstack/react-router";
import { Home } from "../components/home";
import { pageHead } from "../config/site";
import { images } from "../config/images";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "PARDEEP GEAR INDUSTRIES",
      "PGI manufactures precision gears and industrial components in Faridabad, Haryana. Explore our machinery, products and engineering capabilities.",
      images["hero"],
    ),
  component: Home,
});
