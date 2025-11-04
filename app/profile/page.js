import EditForm from "@/component/profile/info/EditForm";
import { getFetch } from "@/utils/fetch";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    redirect("/auth/login")
  }
  const user = await getFetch("/profile/info", {
    Authorization: `Bearer ${token.value}`,
  });

  return (
    <div className="vh-70">
      <EditForm user={user} />
    </div>
  );
}
