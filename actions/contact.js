"use server";

import { postFetch } from "@/utils/fetch";
import { handleError } from "@/utils/helper";

async function create(prevState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const text = formData.get("text");

  if (!name === "" || !email === "" || !subject === "" || !text === "") {
    return {
      status: "error",
      message: "پر کردن تمامی موارد فرم الزامیست.",
    };
  }

  const data = await postFetch("/contact-us", { name, email, subject, text });
  
  if (data.status === "success") {
    return {
      status: data.status,
      message: "پیام شما با موفقیت ارسال شد.",
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

export { create };
