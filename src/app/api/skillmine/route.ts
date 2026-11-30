import { NextResponse } from "next/server";
import { SKILLMINE_PILLARS, SKILLMINE_PRODUCTS } from "@/lib/skillmine-data";

export async function GET() {
  return NextResponse.json({
    company: "Skillmine Technology Consulting",
    website: "https://skill-mine.com",
    regions: ["India", "Middle East (KSA)", "Global"],
    metrics: {
      activeProducts: SKILLMINE_PRODUCTS.length,
      servicePillars: SKILLMINE_PILLARS.length,
      complianceScore: "99.4%",
      socUptime: "99.99%",
    },
    products: SKILLMINE_PRODUCTS,
    pillars: SKILLMINE_PILLARS,
    timestamp: new Date().toISOString(),
  });
}
