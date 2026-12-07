import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "Get Me A Chai | Support Creators",
  description:
    "Get Me A Chai is a platform where you can support your favourite creators with virtual chai donations. Send support, make contributions, and explore the donation leaderboard.",
  applicationName: "Get Me A Chai",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="">
        <SessionWrapper>
          <Navbar />
          <div className="min-h-[82.5vh] [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] ">

            {children}
          </div>

          <Footer />
        </SessionWrapper>
      </body>


    </html >
  );
}
