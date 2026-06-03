import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI HUB-HTC | Enterprise Private AI Platform",
  description:
    "Private AI platform for enterprise teams with RAG, Private GPT, model routing, and on-premise deployment options.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
