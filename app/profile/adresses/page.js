import CreateForm from "@/component/profile/adresses/CreateForm";
import EditForm from "@/component/profile/adresses/EditForm";
import { getFetch } from "@/utils/fetch";
import { cookies } from "next/headers";

export default async function AdressesPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    throw new Error("لطفا دوباره وارد شوید، هیچ توکنی یافت نشد.");
  }
  const { addresses, provinces, cities } = await getFetch(
    "/profile/addresses",
    {
      Authorization: `Bearer ${token.value}`,
    }
  );

  return (
    <>
      <CreateForm provinces={provinces} cities={cities} />
      <hr />

      {addresses.map((address) => (
        <EditForm
          key={address.id}
          address={address}
          provinces={provinces}
          cities={cities}
        />
      ))}
    </>
  );
}
