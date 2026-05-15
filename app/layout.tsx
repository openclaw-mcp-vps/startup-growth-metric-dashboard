import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Growth Metric Dashboard",
  description: "One dashboard for all startup growth metrics. Aggregate Stripe, Google Analytics, Mixpanel and more into a single founder view."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="24202ec2-dd64-4e31-a96d-02873d29cab5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
