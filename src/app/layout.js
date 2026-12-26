import { Exo } from "next/font/google";
import "./globals.css";
const exo = Exo({ subsets: ["latin"] });
export const metadata = { title: "FITBEGIN" };
export default function RootLayout({ children }) {
  return <html lang="en"><body className={exo.className}>{children}</body></html>;
}
