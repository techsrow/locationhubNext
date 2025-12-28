
import Footer from "./components/footer/FooterDesktop";
import Header from "./components/header/Header";
import "./globals.css";
import { Quicksand } from "next/font/google";


const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  
});

export const metadata = {
  title: "Locations Hub",
  description: "Premium Shoot Locations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={quicksand.className}>
        <Header />
        {children}
         <Footer />
      </body>
    </html>
  );
}

