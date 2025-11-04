"use client";

import { paymentVerify } from "@/actions/cart";
import { clearCart } from "@/redux/slices/cartSlice";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export default function PaymentVerifyPage() {
  const searchParams = useSearchParams();
  const trackId = searchParams.get("trackId");
  const status = searchParams.get("status");
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [paymentResult, setPaymentResult] = useState(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const data = await paymentVerify(trackId, status);
        setPaymentResult(data);

        if (data?.status === "success") {
          dispatch(clearCart());
        }
      } catch (err) {
        setPaymentResult({ status: "error", error: "خطا در ارتباط با سرور" });
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [trackId, status, dispatch]);

  if (loading) {
    return (
      <section className="auth_section">
        <div className="container text-center mt-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3">در حال بررسی وضعیت پرداخت...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="auth_section">
      <div className="container">
        <div className="row mt-5">
          <div className="col-md-6 offset-md-3 text-center">
            <div className="card">
              <div className="card-body">
                <div className="text-center mb-5">
                  <i
                    className={
                      paymentResult?.status === "success"
                        ? "bi bi-check-circle-fill text-success fs-1"
                        : "bi bi-x-circle-fill text-danger fs-1"
                    }
                  ></i>
                  {paymentResult?.status === "success" ? (
                    <h5 className="mt-3 text-success">
                      پرداخت شما با موفقیت انجام شد
                    </h5>
                  ) : (
                    <h5 className="mt-3 text-danger">
                      {paymentResult?.error || "پرداخت ناموفق بود"}
                    </h5>
                  )}
                </div>
                <div className="d-flex justify-content-between">
                  {paymentResult?.status === "success" ? (
                    <Link href="/profile" className="btn btn-primary">
                      مشاهده سفارش
                    </Link>
                  ) : (
                    <Link href="/cart" className="btn btn-primary">
                      بازگشت به سبد خرید
                    </Link>
                  )}
                  <Link href="/" className="btn btn-dark">
                    بازگشت به سایت
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}