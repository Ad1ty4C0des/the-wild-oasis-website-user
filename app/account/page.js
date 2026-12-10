import { auth } from "../_lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Account",
};

export default async function Page() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const firstName = session.user.name?.split(" ").at(0) || "Guest";

  return (
    <header className="pb-xl">
      <h1 className="text-display-s">{firstName}&apos;s guest area</h1>
      <p className="lead mt-lg">
        Manage your upcoming stays, review past escapes, and update your
        preferences for your next retreat into nature.
      </p>
    </header>
  );
}
