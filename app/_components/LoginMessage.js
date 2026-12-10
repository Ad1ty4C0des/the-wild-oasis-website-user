import Link from "next/link";

function LoginMessage() {
  return (
    <div className="px-lg py-xl border-t border-card-edge text-center">
      <p className="text-ink-2">
        Please{" "}
        <Link href="/login" className="link">
          log in
        </Link>{" "}
        to reserve this cabin.
      </p>
    </div>
  );
}

export default LoginMessage;
