import Spinner from "@/app/_components/Spinner";

export default function Loading() {
  return (
    <div className="grid justify-items-center pt-3xl">
      <Spinner />
      <p className="text-muted">Loading cabin data…</p>
    </div>
  );
}
