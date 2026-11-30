import { redirect } from "next/navigation";

export default function HopTwoPage() {
  redirect("/dashboard?from=multi-hop");
}
