import { signOutAction } from "../_lib/actions";

function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button className="flex items-center h-12 w-full text-muted hover:text-ink transition-colors duration-short ease-out">
        Sign out
      </button>
    </form>
  );
}

export default SignOutButton;
