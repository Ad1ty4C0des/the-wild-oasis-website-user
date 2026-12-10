"use client";

import { useState } from "react";
import { updateGuest } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function UpdateProfileForm({ guest, children }) {
  const [count, setCount] = useState();

  const { fullName, email, nationality, nationalID, countryFlag } = guest;

  return (
    <form
      action={updateGuest}
      className="stock p-lg md:p-xl grid grid-cols-1 md:grid-cols-2 gap-x-xl gap-y-lg"
    >
      <div>
        <label htmlFor="fullName" className="field-label">
          Full name
        </label>
        <input
          disabled
          id="fullName"
          defaultValue={fullName}
          name="fullName"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Email address
        </label>
        <input
          disabled
          id="email"
          defaultValue={email}
          name="email"
          className="field"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="nationality" className="field-label">
            Where are you from?
          </label>
          <img src={countryFlag} alt="Country flag" className="h-4 rounded-[1px]" />
        </div>

        {children}
      </div>

      <div>
        <label htmlFor="nationalID" className="field-label">
          National ID number
        </label>
        <input
          id="nationalID"
          defaultValue={nationalID}
          name="nationalID"
          className="field"
        />
      </div>

      <div className="md:col-span-2 flex justify-end pt-xs">
        <div className="w-full sm:w-auto sm:min-w-[220px]">
          <SubmitButton pendingLabel={"Updating…"}>Update profile</SubmitButton>
        </div>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
