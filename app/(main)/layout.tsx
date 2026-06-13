import { ReactNode } from "react";

export default function MainLayout({
  children,
}: {
  children: Readonly<ReactNode>;
}) {
  return <div className="mt-16">{children}</div>;
}
