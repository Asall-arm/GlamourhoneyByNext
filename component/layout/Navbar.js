"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import AuthContext from "@/context/AuthContext";
import { useSelector } from "react-redux";

export default function Header() {
  const pathname = usePathname;
  const { user } = useContext(AuthContext);
  const state = useSelector((state => state.shoppingCart))

  return (
    <div className={pathname === "/" ? "" : "sub_page"}>
      <div className="hero_area">
        <header
          className="header_section"
          style={{
            backgroundColor: "linear-gradient(to bottom, #000000, #808080)",
          }}
        >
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
                    <Link
                      className="nav-link"
                      href="/"
                      style={{ color: "white" }}
                    >
                      صفحه اصلی
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/menu" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link
                      className="nav-link"
                      href="/menu"
                      style={{ color: "white" }}
                    >
                      منو
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/about" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link
                      className="nav-link"
                      href="/about"
                      style={{ color: "white" }}
                    >
                      درباره ما
                    </Link>
                  </li>
                  <li
                    className={
                      pathname == "/contact" ? "active nav-item" : "nave-item"
                    }
                  >
                    <Link
                      className="nav-link"
                      href="/contact"
                      style={{ color: "white" }}
                    >
                      تماس باما
                    </Link>
                  </li>
                </ul>
                <div className="user_option">
                  <Link className="cart_link position-relative" href="/cart">
                    <i className="bi bi-cart-fill text-white fs-5"></i>
                    <span className="position-absolute top-0 translate-middle badge rounded-pill">
                      {state.cart.length}
                    </span>
                  </Link>
                  {user ? (
                    <Link href="/profile" className="btn-auth">
                      پروفایل
                    </Link>
                  ) : (
                    <Link href="/auth/login" className="btn-auth">
                      ورود
                    </Link>
                  )}
                </div>
              </div>
            </nav>
          </div>
        </header>
      </div>
    </div>
  );
}
