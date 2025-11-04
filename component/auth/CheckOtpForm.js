"use client";

import { useActionState, useContext } from "react";
import { checkOtp } from "@/actions/auth";
import { useEffect } from "react";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";
import AuthContext from "@/context/AuthContext";
import ResendOtpButton from "./ResendOtpButton";
import { useRouter } from "next/navigation";

export default function CheckOtpForm() {
  const [stateOtp, formActionOtp, isPendingOtp] = useActionState(checkOtp, {});
  const { loginContext } = useContext(AuthContext);
  const router = useRouter()

  useEffect(() => {
    if (stateOtp?.status === "error") {
      toast.error(stateOtp.message);
    }
    if (stateOtp?.status === "success") {
      toast.success(stateOtp.message);
      loginContext(stateOtp.user);
      router.push("/");
    }
  }, [stateOtp]);

  return (
    <div className="card-body">
      <div className="form_container">
        <form action={formActionOtp}>
          <div className="mb-3">
            <label className="form-label">کد ورود</label>
            <input name="otp" type="text" className="form-control" />
          </div>
          <SubmitButton
            pending={isPendingOtp}
            title="تایید"
            style="btn btn-primary btn-auth"
          />
        </form>
        <ResendOtpButton />
        
      </div>
    </div>
  );
}
