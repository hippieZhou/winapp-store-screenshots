import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WinApp Store Screenshots — Microsoft Store 宣传图生成器",
  description:
    "配置驱动的 Microsoft Store 应用宣传图与主视觉生成器，支持 Windows 11 原生窗口外壳、Fluent Design 模板与无透明通道高清 PNG 导出。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased selection:bg-blue-500/30 selection:text-blue-100">
        {children}
      </body>
    </html>
  );
}
