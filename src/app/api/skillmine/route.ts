import { NextResponse } from "next/server";
import { INDUSTRIES, OFFICES, PRODUCTS, SERVICES } from "@/lib/site-data";

export async function GET() {
  return NextResponse.json({
    company: "Skillmine",
    website: "https://skill-mine.com",
    services: SERVICES.map(({ slug, title, offerings }) => ({ slug, title, offerings })),
    products: PRODUCTS.map(({ id, name, category }) => ({ id, name, category })),
    industries: INDUSTRIES.map((i) => i.name),
    offices: OFFICES.map((o) => `${o.city}, ${o.country}`),
    timestamp: new Date().toISOString(),
  });
}
