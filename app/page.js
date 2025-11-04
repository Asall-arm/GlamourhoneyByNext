import About from "@/component/About";
import Header from "@/component/layout/Headers";
import Contact from "@/component/Contact/contact";
import Features from "@/component/Features";
import ProductsTab from "@/component/products/ProductTab";
import { getFetch } from "@/utils/fetch";

export default async function Home() {
  const productsTab = await getFetch("/products/products-tabs");
  console.log(productsTab);

  return (
    <>
      <Header />
      <Features />
      <ProductsTab
        tabList={productsTab.tabList}
        tabPanel={productsTab.tabPanel}
      />
      <About />
      <Contact />
    </>
  );
}
