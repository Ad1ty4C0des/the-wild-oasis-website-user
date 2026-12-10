import Link from "next/link";

function NotFound() {
  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl">
      <h1 className="text-display-s">This cabin could not be found</h1>
      <Link href="/cabins" className="btn mt-xl">
        Go back to all cabins
      </Link>
    </div>
  );
}

export default NotFound;
