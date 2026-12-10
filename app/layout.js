import { Hanken_Grotesk } from "next/font/google";
import "react-day-picker/dist/style.css";
import "@/app/_styles/globals.css";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import ChatWidget from "./_components/ChatWidget";
import ScrollReveal from "./_components/ScrollReveal";
import { ReservationProvider } from "./_components/ReservationContext";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
  weight: ["400"],
});

export const metadata = {
  title: {
    template: "%s - The Wild Oasis",
    default: "Welcome - The Wild Oasis",
  },
  description:
    "Experience The Wild Oasis - a luxury nature retreat offering elegant stays, serene views, and unforgettable hospitality surrounded by untamed wilderness.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={hanken.variable} suppressHydrationWarning>
      <head>
        {/* Apply a saved light/dark choice before first paint, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=sentient@300,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-paper text-ink-2 min-h-screen flex flex-col">
        <Header />

        <div className="flex-1">
          <main className="w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>

        <Footer />
        <ChatWidget />
        <ScrollReveal />
      </body>
    </html>
  );
}
