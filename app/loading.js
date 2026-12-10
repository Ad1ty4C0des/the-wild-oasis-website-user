import Spinner from "@/app/_components/Spinner";

export default function Loading() {
  return (
    <div className="pt-3xl" role="status" aria-label="Loading">
      <Spinner />
    </div>
  );
}
