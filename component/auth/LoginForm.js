"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";
import { useEffect } from "react";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";

export default function LoginForm({setStep}) {
    const [stateLogin, formActionLogin, isPendingLogin] = useActionState(
        login,
        {}
      );
    
      useEffect(() => {
        // toast(stateLogin?.message, {type: `${stateLogin?.status}`})
        if (stateLogin?.status === "error") {
            toast.error(stateLogin.message);
          }
          if (stateLogin?.status === "success") {
            toast.success(stateLogin.message);
            setStep(2)
          }
      }, [stateLogin]);

  return (
    <div className="card-body">
    <div className="form_container">
      <form action={formActionLogin}>
        <div className="mb-3">
          <label className="form-label">شماره موبایل</label>
          <input
            name="cellphone"
            type="text"
            className="form-control"
            />
        </div>
        <SubmitButton
          pending={isPendingLogin}
          title="ورود"
          style="btn btn-primary btn-auth"
        />
      </form>
    </div>
  </div>
  )
}
