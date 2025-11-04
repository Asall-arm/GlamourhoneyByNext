"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import SubmitButton from "@/component/SubmitButton";
import { checkCoupon } from "@/actions/cart";

export default function CreateForm({ provinces, cities }) {
  const [citiesFilter, setCitiesFilter] = useState([]);
  const [stateCreate, formActionCreate, isPending] = useActionState(
    checkCoupon,
    {}
  );

  useEffect(() => {
    if (stateCreate?.status === "error") {
      toast.error(stateCreate.message);
    }
    if (stateCreate?.status === "success") {
      toast.success(stateCreate.message);
    }
  }, [stateCreate]);

  function changeProvince(e) {
    setCitiesFilter(
      cities.filter((city) => city.province_id == e.target.value)
    );
  }

  return (
    <>
      <button
        className="btn btn-primary"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapseExample"
      >
        ایجاد آدرس جدید
      </button>

      <form
        action={formActionCreate}
        className="collapse mt-3"
        id="collapseExample"
      >
        <div className="card card-body">
          <div className="row g-4">
            <div className="col col-md-6">
              <label className="form-label">عنوان</label>
              <input name="title" type="text" className="form-control" />
            </div>
            <div className="col col-md-6">
              <label className="form-label">شماره تماس</label>
              <input name="cellphone" type="text" className="form-control" />
            </div>
            <div className="col col-md-6">
              <label className="form-label">کد پستی</label>
              <input name="postal_code" type="text" className="form-control" />
            </div>
            <div className="col col-md-6">
              <label className="form-label">استان</label>
              <select
                name="province_id"
                className="form-select"
                onChange={changeProvince}
              >
                {provinces.map((province) => (
                  <option key={province.id} value={province.id} selected>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col col-md-6">
              <label className="form-label">شهر</label>
              <select name="city_id" className="form-select">
                {citiesFilter.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col col-md-12">
              <label className="form-label">آدرس</label>
              <textarea
                name="address"
                type="text"
                rows="5"
                className="form-control"
              ></textarea>
            </div>
          </div>
          <div>
            <SubmitButton
              title="ایجاد"
              style="btn btn-primary mt-4"
              pending={isPending}
            />
          </div>
        </div>
      </form>
    </>
  );
}
