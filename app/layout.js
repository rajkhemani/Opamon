
import "./globals.css";

export const metadata = {
  title: "LUXOR9 Lite Cloud",
  description: "Lightweight cloud video studio for the LUXOR9 brand. Phone control, free GPU workers, FFmpeg finish.",
  manifest: "/manifest.json"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
