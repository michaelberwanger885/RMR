import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Your RMR Benefits Account",
  description: "Register for your RMR Benefits account. Provide your information to get started with managing your employee benefits.",
  openGraph: {
    title: "Create Your RMR Benefits Account",
    description: "Register for your RMR Benefits account and manage your employee benefits.",
  },
  twitter: {
    title: "Create Your RMR Benefits Account",
    description: "Register for your RMR Benefits account and manage your employee benefits.",
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
