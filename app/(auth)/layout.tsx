import { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: Readonly<ReactNode>;
}) {
  return <div className="flex justify-center pt-40">{children}</div>;
}
