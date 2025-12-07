import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Task Tracker - Отслеживание времени задач",
  description: "Приложение для отслеживания времени выполнения рабочих задач"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
