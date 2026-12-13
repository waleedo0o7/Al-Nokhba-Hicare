import { Tajawal } from "next/font/google";

/**
 * Primary Arabic & Latin brand font loaded via Next.js font optimization.
 */
export const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});
