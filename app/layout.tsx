import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "遠州森乃茶 | The Art of Brewing.",
  description:
    "淹れる時間も、味わいのひとつ。遠州森乃茶は「淹れる工程そのものを楽しむ」という新しい価値を届けるブランドです。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Zen+Kaku+Gothic+New:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-washi text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
