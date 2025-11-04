"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";
import { payment } from "@/actions/cart";
import { useRouter } from "next/navigation";

export default function Payment({ cart, coupon, addressId }) {
  const [statePayment, formActionPayment, isPending] = useActionState(payment, {});
  const router = useRouter();

  useEffect(() => {
    if (statePayment?.status === "error") {
      toast.error(statePayment.message);
    }
    if (statePayment?.status === "success") {
      toast.success(statePayment.message);
      router.push(statePayment.url);
    }
  }, [statePayment]);

  return (
    <form action={formActionPayment}>
      <input type="hidden" name="cart" value={JSON.stringify(cart)} />
      <input type="hidden" name="coupon" value={coupon.code} />
      <input type="hidden" name="address_id" value={addressId} />

      <SubmitButton
        title="پرداخت"
        style="user_option btn-auth mt-4"
        pending={isPending}
        onClick={}
      />
    </form>
  );
}
