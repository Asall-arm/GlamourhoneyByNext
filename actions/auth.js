"use server";

import { postFetch } from "@/utils/fetch";
import { handleError } from "@/utils/helper";
import { cookies } from "next/headers";

async function login(prevState, formData) {
  const cellphone = formData.get("cellphone");

  if (cellphone === "") {
    return {
      status: "error",
      message: "شماره موبایل الزامیست.",
    };
  }

  const pattern = /^(\+98|0)?9\d{9}$/;
  if (!pattern.test(cellphone)) {
    return {
      status: "error",
      message: "فرمت شماره موبایل معتبر نیست.",
    };
  }

  const data = await postFetch("/auth/login", { cellphone });

  if (data.status === "success") {
    const cookieStore = cookies();
    cookieStore.set("login_token", data.data.login_token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1week
    });

    return {
      status: data.status,
      message: "کد تایید با موفقیت برای شما ارسال شد.",
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

async function checkOtp(StateOtp, formData) {
  const otp = formData.get("otp");

  if (otp === "") {
    return {
      status: "error",
      message: "کد ورود الزامیست.",
    };
  }

  const pattern = /^[0-9]{6}$/;
  if (!pattern.test(otp)) {
    return {
      status: "error",
      message: "کد ورود معتبر نیست.",
    };
  }

  const loginToken = cookies().get("login_token");
  if (!loginToken) {
    return {
      status: "error",
      message: "توکن ورودی شما معتبر نیست، یک بار دیگر تلاش کنید.",
    };
  }

  const data = await postFetch("/auth/check-otp", {
    otp,
    login_token: loginToken.value,
  });

  if (data.status === "success") {
    cookies().delete("login_token");
    const cookieStore = cookies();
    cookieStore.set("token", data.data.token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1week
    });

    return {
      status: data.status,
      message: "شما با موفقیت وارد شدید.",
      user: data.data.user,
    };
  } else {
    return {
      status: data.status,
      message: "کد وارد شده اشتباه است.",
    };
  }
}

async function me() {
  const token = cookies().get("token");

  if (!token) {
    return {
      status: "error",
      message: "not Authorized.",
    };
  }

  // ("Autho")
  const data = await postFetch("/auth/me", {}, {'Authorization': `Bearer ${token.value}`});

  if (data.status === "success") {
    return {
      user: data.data
    };
  } else {
    return {
      status: data.status,
      message: "کد وارد شده اشتباه است.",
    };
  }
}

async function resendOtp(prevState, formData) {
  // دریافت کوکی
  const tokenCookie = cookies().get("login_token");
  console.log("resendOtp - tokenCookie:", tokenCookie);

  // بررسی وجود مقدار واقعی
  if (!tokenCookie?.value) {
    return {
      status: "error",
      message: "توکن ورودی شما معتبر نیست.",
    };
  }

  const login_token = tokenCookie.value;

  // تماس با API و ارسال login_token صحیح
  const data = await postFetch("/auth/resend-otp", {
    login_token,
  });
  console.log("resend-otp API response:", data);

  if (data.status === "success") {
    // تنظیم کوکی جدید (اگر سرور توکن جدید فرستاد)
    if (data?.data?.login_token) {
      const cookieStore = cookies();
      cookieStore.set("login_token", data.data.login_token, {
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 1 week
      });
      console.log("resendOtp - new token set:", data.data.login_token);
    } else {
      console.warn("resendOtp - API returned success but no new login_token");
    }

    return {
      status: "success",
      message: "کد ورود دوباره برای شما ارسال شد.",
      user: data.data?.user ?? null,
    };
  } else {
    return {
      status: data.status,
      message: handleError ? handleError(data.message) : data.message,
    };
  }
}

async function logout() {
  const token = cookies().get("token");

  const data = await postFetch("/auth/logout", {}, {'Authorization': `Bearer ${token.value}`});

  if (data.status === "success") {
    cookies().delete('token')
    return {
      success: "you are logged out"
    };
  } else {
    return {
      status: data.status,
      message: "user forbidden",
    };
  }
}

export { login, checkOtp, me, resendOtp, logout };
