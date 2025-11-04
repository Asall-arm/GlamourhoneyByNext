import Table from "@/component/profile/orders/Table";
import { Suspense } from "react";
import Loading from "./Loading";

export default function OrdersPage({ searchParams }) {
    const params = new URLSearchParams(
        Object.fromEntries(
          Object.entries(searchParams || {}).filter(([_, v]) => typeof v !== "symbol")
        )
      );

  return (
    <div>
      <Suspense key={params.toString()} fallback={<Loading />}>
        <Table params={params.toString()} />
      </Suspense>
    </div>
  );
}
