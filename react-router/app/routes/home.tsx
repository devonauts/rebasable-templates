import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Router on Rebasable" },
    { name: "description", content: "React Router (Remix) starter deployed on Rebasable" },
  ];
}

export default function Home() {
  return <Welcome />;
}
