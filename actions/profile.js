"use server";

import { postFetch } from "@/utils/fetch";
import { handleError } from "@/utils/helper";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

async function editInfo(State, formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  if (!name) {
    return { status: "error", message: "فیلد نام و نام خانوادگی الزامیست." };
  }
  if (!email) {
    return { status: "error", message: "فیلد ایمیل الزامیست." };
  }

  const token = cookies().get("token");
  if (!token) {
    return {
      status: "error",
      message: "توکن شما یافت نشد. لطفاً دوباره وارد شوید.",
    };
  }

  const data = await postFetch(
    "/profile/info/edit",
    { name, email },
    { Authorization: `Bearer ${token.value}` }
  );

  if (data.status === "success") {
    return {
      status: "success",
      message: "ویرایش اطلاعات با موفقیت انجام شد.",
      user: data.data.user,
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

async function createAddress(State, formData) {
  const title = formData.get("title");
  const cellphone = formData.get("cellphone");
  const postal_code = formData.get("postal_code");
  const province_id = formData.get("province_id");
  const city_id = formData.get("city_id");
  const address = formData.get("address");

  if (title === "") {
    return { status: "error", message: "فیلد عنوان الزامیست." };
  }
  const cellphonePattern = /^(\+98|0)?9\d{9}$/i;
  if (cellphone === "" || !cellphonePattern.test(cellphone)) {
    return { status: "error", message: "فیلد شماره تلفن نامعتبرست." };
  }
  const postalcodePattern = /^\d{5}[ -]?\d{5}$/i;
  if (postal_code === "" || !postalcodePattern.test(postal_code)) {
    return { status: "error", message: "فیلد کد پستی نامعتبرست." };
  }
  if (address === "") {
    return { status: "error", message: "فیلد آدرس الزامیست." };
  }

  const token = cookies().get("token");
  if (!token) {
    return {
      status: "error",
      message: "توکن شما یافت نشد. لطفاً دوباره وارد شوید.",
    };
  }

  const data = await postFetch(
    "/profile/addresses/create",
    { title, cellphone, postal_code, province_id, city_id, address },
    { Authorization: `Bearer ${token.value}` }
  );

  if (data.status === "success") {
    return {
      status: "success",
      message: "ثبت آدرس با موفقیت انجام شد.",
      user: data.data.user,
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

async function editAddress(State, formData) {
  const title = formData.get("title");
  const cellphone = formData.get("cellphone");
  const postal_code = formData.get("postal_code");
  const province_id = formData.get("province_id");
  const city_id = formData.get("city_id");
  const address = formData.get("address");
  const address_id = formData.get("address_id");


  if (title === "") {
    return { status: "error", message: "فیلد عنوان الزامیست." };
  }
  const cellphonePattern = /^(\+98|0)?9\d{9}$/i;
  if (cellphone === "" || !cellphonePattern.test(cellphone)) {
    return { status: "error", message: "فیلد شماره تلفن نامعتبرست." };
  }
  const postalcodePattern = /^\d{5}[ -]?\d{5}$/i;
  if (postal_code === "" || !postalcodePattern.test(postal_code)) {
    return { status: "error", message: "فیلد کد پستی نامعتبرست." };
  }
  if (address === "") {
    return { status: "error", message: "فیلد آدرس الزامیست." };
  }
  if (address_id === null || address_id === "" ) {
    return { status: "error", message: "فیلد آدرس الزامیست." };
  }

  const token = cookies().get("token");
  if (!token) {
    return {
      status: "error",
      message: "توکن شما یافت نشد. لطفاً دوباره وارد شوید.",
    };
  }

  const data = await postFetch(
    "/profile/addresses/edit",
    { title, cellphone, postal_code, province_id, city_id, address, address_id },
    { Authorization: `Bearer ${token.value}` }
  );

  if (data.status === "success") {
    return {
      status: "success",
      message: "ویرایش آدرس با موفقیت انجام شد.",
      user: data.data.user,
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

async function deleteAddress(State, formData) {

  const address_id = formData.get("address_id");

  if (address_id === null || address_id === "" ) {
    return { status: "error", message: "فیلد آدرس الزامیست." };
  }

  const token = cookies().get("token");
  if (!token) {
    return {
      status: "error",
      message: "توکن شما یافت نشد. لطفاً دوباره وارد شوید.",
    };
  }

  const data = await postFetch(
    "/profile/addresses/delete",
    { address_id },
    { Authorization: `Bearer ${token.value}` }
  );

  if (data.status === "success") {
    revalidatePath("/profile/addresses")
    return {
      status: "success",
      message: "حذف آدرس با موفقیت انجام شد.",
      user: data.data.user,
    };
  } else {
    return {
      status: data.status,
      message: handleError(data.message),
    };
  }
}

export { editInfo, createAddress, editAddress, deleteAddress };
