import { headers } from "next/headers";
import { redirect } from "next/navigation";

// The "عربي" button: Egypt gets the Egyptian page (EGP); everyone else gets the
// Saudi page, written in standard Arabic with prices in SAR.
export async function GET() {
  const country = (await headers()).get("x-vercel-ip-country");
  const egypt = country === "EG" || (!country && process.env.NODE_ENV === "development");
  redirect(egypt ? "/services/egypt" : "/services/saudi-arabia");
}
