import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

const companyKey = "my super secret key";

export function meta({ }: Route.MetaArgs) {
  console.log("companyKey", companyKey);
  let age = 123;
  return [
    { title: "New React Router App" + companyKey },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <Welcome />;
}