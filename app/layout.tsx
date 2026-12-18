import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CivicStep",
  description: "自分に合うボランティアの選び方がわからない人をサポートするマッチングサービス",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
