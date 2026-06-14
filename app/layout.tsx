import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LateFeePro – Automatically Add Late Fees to Overdue Invoices",
  description: "Connect your invoicing tools and automatically calculate late fees based on your contract terms. Send automated reminders and get paid faster."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3923cd67-cffa-4850-af96-0debbe6f1236"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
