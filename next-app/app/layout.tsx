import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beyond the Music",
  description: "An interactive music discovery website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
