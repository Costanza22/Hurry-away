import { redirect } from "next/navigation";

export default function SosRedirectPage() {
  redirect("/?to=sos");
}
