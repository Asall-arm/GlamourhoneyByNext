"use client";

// import Link from "next/link";
import heroImage from "../../public/images/hero-bg.jpg";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import AuthContext from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname;
  const { user } = useContext(AuthContext);

  return (
    <div className={pathname === "/" ? "" : "sub_page"}>
      <div className="hero_area">
        <section className="slider_section">
          <div className="bg-box" style={{ height: "551px" }}>
            <Image src={heroImage} priority alt="hero-image" />
          </div>
          <div
            id="customCarousel1"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="container">
                  <div className="row">
                    <div className="col-md-7 col-lg-6">
                      <div className="detail-box">
                        <h2 className="mb-3 fw-bold">گلامور هانی</h2>
                        <p>
                          فروشگاه گلامور هانی، مقصدی بی‌نظیر برای عاشقان زیبایی
                          و مد است. ما با ارائه محصولات باکیفیت و متنوع، از
                          لوازم آرایشی گرفته تا اکسسوری‌های شیک، به شما کمک
                          می‌کنیم تا بهترین نسخه از خودتان را به نمایش بگذارید.
                          تیم ما متعهد به ارائه خدمات مشتریان عالی و تجربه خریدی
                          لذت‌بخش است. با ما همراه شوید و دنیای زیبایی را کشف
                          کنید. گلامور هانی، جایی که زیبایی و کیفیت در هم
                          می‌آمیزند!
                        </p>
                        <div className="btn-box">
                          <a href="" className="btn1">
                            سفارش
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="container">
                  <div className="row">
                    <div className="col-md-7 col-lg-6">
                      <div className="detail-box">
                        <h2 className="mb-3 fw-bold">لورم ایپسوم متن ساختگی</h2>
                        <p>
                          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                          چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون
                          بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و
                          برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع
                          با هدف بهبود ابزارهای کاربردی می باشد.
                        </p>
                        <div className="btn-box">
                          <a href="" className="btn1">
                            سفارش
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="container">
                  <div className="row">
                    <div className="col-md-7 col-lg-6">
                      <div className="detail-box">
                        <h2 className="mb-3 fw-bold">لورم ایپسوم متن ساختگی</h2>
                        <p>
                          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                          چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون
                          بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و
                          برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع
                          با هدف بهبود ابزارهای کاربردی می باشد.
                        </p>
                        <div className="btn-box">
                          <a href="" className="btn1">
                            سفارش
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="container">
              <ol className="carousel-indicators">
                <li
                  data-bs-target="#customCarousel1"
                  data-bs-slide-to="0"
                  className="active"
                ></li>
                <li data-bs-target="#customCarousel1" data-bs-slide-to="1"></li>
                <li data-bs-target="#customCarousel1" data-bs-slide-to="2"></li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
