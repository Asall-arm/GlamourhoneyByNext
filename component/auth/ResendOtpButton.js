"use client";

import { useActionState, useState, useEffect } from "react";
import { resendOtp } from "@/actions/auth";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";

export default function ResendOtpButton() {
  const [stateResendOtp, formActionResendOtp, isPendingResendOtp] =
    useActionState(resendOtp, {});

  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (stateResendOtp?.status === "error") {
      toast.error(stateResendOtp.message);
    }
    if (stateResendOtp?.status === "success") {
      toast.success(stateResendOtp.message);
      setMinutes(0);
      setSeconds(30);
    }
  }, [stateResendOtp]);

  useEffect(() => {
    let interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds((prev) => prev - 1);
      } else if (minutes > 0) {
        setMinutes((prev) => prev - 1);
        setSeconds(59);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds, minutes]);

  const formatTime = (time) => time.toString().padStart(2, "0");

  return (
    <div className="resend-otp-btn">
      {seconds > 0 || minutes > 0 ? (
        <div className="mb-1 me-3">
          {formatTime(minutes)}:{formatTime(seconds)}
        </div>
      ) : (
        <form action={formActionResendOtp}>
          <SubmitButton title="ارسال دوباره" style="btn btn-dark" />
        </form>
      )}
    </div>
  );
}