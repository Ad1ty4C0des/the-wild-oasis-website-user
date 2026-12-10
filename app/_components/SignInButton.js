import { signInAction } from "../_lib/actions";

function SignInButton() {
  return (
    <form action={signInAction}>
      <button className="btn relative z-[1]">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="20"
          width="20"
        />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}

export default SignInButton;
