import Image from "next/image";
import aboutImage from "../public/images/logo.jpeg";

export default function About() {
  return (
    <section className="about_section layout_padding">
      <div className="container">
        <div className="row">
          <div className="col-md-6 ">
            <div className="img-box">
              <Image
                src={aboutImage}
                width={445}
                height={450}
                alt="about-image"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="detail-box">
              <div className="heading_container">
                <h2>گلامور هانی</h2>
              </div>
              <p>
              فروشگاه گلامور هانی، مقصدی بی‌نظیر برای عاشقان زیبایی و مد است. ما با ارائه محصولات باکیفیت و متنوع، از لوازم آرایشی گرفته تا اکسسوری‌های شیک، به شما کمک می‌کنیم تا بهترین نسخه از خودتان را به نمایش بگذارید. تیم ما متعهد به ارائه خدمات مشتریان عالی و تجربه خریدی لذت‌بخش است. با ما همراه شوید و دنیای زیبایی را کشف کنید. گلامور هانی، جایی که زیبایی و کیفیت در هم می‌آمیزند!
              </p>
              <a href="">مشاهده بیشتر</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
