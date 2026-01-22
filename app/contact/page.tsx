import { redirect } from "next/navigation";

const isAuthenticated = true;

export default function Page() {
  if (!isAuthenticated) {
    redirect("/oauth2/authorization/itp-frontbff");
  } else {
    redirect("/");
  }

  return <h1 className="text-6xl text-amber-500 text-center ">Contact Page</h1>;
}
