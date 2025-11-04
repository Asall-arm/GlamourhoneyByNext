"use client";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";
import { checkCoupon } from "@/actions/cart";

export default function Coupon({ setCoupon }) {
  const [state, formAction, isPending] = useActionState(checkCoupon, {});

  useEffect(() => {
    if (state?.status === "error") {
      toast.error(state.message);
    }
    if (state?.status === "success") {
      toast.success(state.message);
      setCoupon({
        code: state.code,
        percent: state.percent,
      });
    }
  }, [state]);

  return (
    <form action={formAction} className="col-12 col-md-6">
      <div className="input-group mb-3">
        <input
          name="code"
          type="text"
          className="form-control"
          placeholder="کد تخفیف"
        />
        <SubmitButton
          title="اعمال کد تخفیف"
          style="input-group-text"
          pending={isPending}
        />
      </div>
    </form>
  );
}
