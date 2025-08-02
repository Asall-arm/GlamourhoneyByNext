"use client";

import Link from "next/link";
import heroImage from "../../public/images/hero-bg.jpg";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname;

  return (
    <div className={pathname === "/" ? "" : "sub_page"}>
      <div className="hero_area">
      

        <header className="header_section" style={{backgroundColor: "linear-gradient(to bottom, #000000, #808080)"}}>
          <div className="container">
            <nav className="navbar navbar-expand-lg custom_nav-container ">
              <Link className="navbar-brand" href="/">
                <span>GlamourHoney</span>
              </Link>

              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>

              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav mx-auto">
                  <li
                    className={
                      pathname == "/" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link className="nav-link" href="/" style={{color: 'white'}}>
                      صفحه اصلی
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/menu" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link className="nav-link" href="/menu" style={{color: 'white'}}>
                      منو
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/about" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link className="nav-link" href="/about" style={{color: 'white'}}>
                      درباره ما
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/contact" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link className="nav-link" href="/contact" style={{color: 'white'}}>
                      تماس باما
                    </Link>
                  </li>
                </ul>
                <div className="user_option">
                  <a className="cart_link position-relative" href="cart.html">
                    <i className="bi bi-cart-fill text-white fs-5"></i>
                    <span className="position-absolute top-0 translate-middle badge rounded-pill">
                      3
                    </span>
                  </a>
                  <a href="login.html" className="btn-auth">
                    ورود
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </header>


          <section className="slider_section" >
            <div className="bg-box" style={{height: '551px'}}>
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
                          <h2 className="mb-3 fw-bold">
                            گلامور هانی
                          </h2>
                          <p>
                          فروشگاه گلامور هانی، مقصدی بی‌نظیر برای عاشقان زیبایی و مد است. ما با ارائه محصولات باکیفیت و متنوع، از لوازم آرایشی گرفته تا اکسسوری‌های شیک، به شما کمک می‌کنیم تا بهترین نسخه از خودتان را به نمایش بگذارید. تیم ما متعهد به ارائه خدمات مشتریان عالی و تجربه خریدی لذت‌بخش است. با ما همراه شوید و دنیای زیبایی را کشف کنید. گلامور هانی، جایی که زیبایی و کیفیت در هم می‌آمیزند!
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
                          <h2 className="mb-3 fw-bold">
                            لورم ایپسوم متن ساختگی
                          </h2>
                          <p>
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
                            صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها
                            و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که
                            لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و
                            کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می
                            باشد.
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
                          <h2 className="mb-3 fw-bold">
                            لورم ایپسوم متن ساختگی
                          </h2>
                          <p>
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
                            صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها
                            و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که
                            لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و
                            کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می
                            باشد.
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
                  <li
                    data-bs-target="#customCarousel1"
                    data-bs-slide-to="1"
                  ></li>
                  <li
                    data-bs-target="#customCarousel1"
                    data-bs-slide-to="2"
                  ></li>
                </ol>
              </div>
            </div>
          </section>
       
      </div>
    </div>
  );
}
