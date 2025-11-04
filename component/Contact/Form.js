"use client";

import { useActionState } from "react";
import { create } from "@/actions/contact";
import { useEffect } from "react";
import { toast } from "react-toastify";
import SubmitButton from "../SubmitButton";

export default function Form() {
  const [state, formAction, isPending] = useActionState(create, {});

  useEffect(() => {
    if (state?.status === "error") {
      toast.error(state.message);
    }
    if (state?.status === "success") {
      toast.success(state.message);
    }
  }, [state]);

  return (
    <div className="form_container">
      <form action={formAction}>
        <div>
          <input
            name="name"
            type="text"
            className="form-control"
            placeholder="نام و نام خانوادگی"
          />
        </div>
        <div style={{dir: 'ltr!important'}}>
          <input
            name="email"
            type="email"
            className="form-control"
            placeholder="ایمیل"
          />
        </div>
        <div>
          <input
            name="subject"
            type="text"
            className="form-control"
            placeholder="موضوع پیام"
          />
        </div>
        <div>
          <textarea
            name="text"
            rows="10"
            style={{ height: "100px" }}
            className="form-control"
            placeholder="متن پیام"
          ></textarea>
        </div>
        <div className="btn_box">
          <SubmitButton
            title="ارسال پیام"
            style="btn btn-primary mt-3"
            pending={isPending}
          />
        </div>
      </form>
    </div>
  );
}