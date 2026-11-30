import { redirect } from "next/navigation";

export default function GoDashboardPage() {
  redirect("/dashboard?from=server-component");
}
