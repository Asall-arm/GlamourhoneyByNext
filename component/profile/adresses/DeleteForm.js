"use client";

import { useActionState, useEffect, useState } from "react";
import SubmitButton from "@/component/SubmitButton";
import { deleteAddress } from "@/actions/profile";
import { toast } from "react-toastify";

export default function DeleteForm({addressId}) {
    const [stateDelete, formActionDelete, isPending] = useActionState(
        deleteAddress,
        {}
      );

      useEffect(() => {
        if (stateDelete?.status === "error") {
          toast.error(stateDelete.message);
        }
        if (stateDelete?.status === "success") {
          toast.success(stateDelete.message);
        }
      }, [stateDelete]);

  return (
    <div className="form-delete-address">
      <form action={formActionDelete}>
        <input type="hidden" name="address_id" value={addressId} />
        <SubmitButton title="حذف" style="btn btn-dark" pending={isPending} />
      </form>
    </div>
  );
}
