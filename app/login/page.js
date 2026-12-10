import SignInButton from "../_components/SignInButton";

export const metadata = {
  title: "Login",
};

export default function Page() {
  return (
    <div className="air">
      <div className="max-w-container mx-auto px-gutter py-3xl grid place-items-center min-h-[70svh]">
        <div className="stock stock-frame w-full max-w-[520px] px-xl py-2xl text-center">
          <h1 className="text-display-s mx-auto pressed">Sign in</h1>
          <p className="mt-md text-ink-2 pressed max-w-[36ch] mx-auto">
            Sign in to access your guest area, manage reservations, and plan
            your next escape.
          </p>
          <div className="mt-xl flex justify-center">
            <SignInButton />
          </div>
        </div>
      </div>
    </div>
  );
}
