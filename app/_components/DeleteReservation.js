"use client";

import { useTransition } from "react";
import SpinnerMini from "./SpinnerMini";

function DeleteReservation({ bookingId, onDelete }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this reservation?"))
      startTransition(() => onDelete(bookingId));
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      aria-busy={isPending}
      className="text-muted underline decoration-rule underline-offset-[0.22em] hover:text-error hover:decoration-error transition-colors duration-short ease-out disabled:cursor-wait"
    >
      {!isPending ? "Delete" : <SpinnerMini />}
    </button>
  );
}

export default DeleteReservation;
