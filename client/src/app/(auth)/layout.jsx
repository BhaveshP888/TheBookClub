import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar.jsx";
import "@/app/globals.css"; 

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const metadata = {
    title: "The Book Club",
    description: "A book club for everyone.",
};

export default function AuthLayout({ children }) {
    return (
      <ClerkProvider>
        <html lang="en" className="light">
          <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          >
            <div className=" bg-gradient-to-bl from-gray-900 to-indigo-900">
              {children}
            </div>
          </body>
        </html>
      </ClerkProvider>
    );
}