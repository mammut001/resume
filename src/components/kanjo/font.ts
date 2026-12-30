import localFont from "next/font/local";

/** Nunito (SIL OFL, see fonts/OFL.txt), Latin subset, weights 400 to 900. Chinese text falls back to the system font. */
export const kanjoFont = localFont({
  src: "./fonts/nunito-latin.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--font-kanjo",
});
