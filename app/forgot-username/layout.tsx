import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recover Your Username | RMR Benefits",
  description: "Forgot your RMR Benefits username? Find your username in just a few steps and regain access to your employee benefits account.",
  openGraph: {
    title: "Recover Your Username | RMR Benefits",
    description: "Recover your RMR Benefits username securely.",
  },
  twitter: {
    title: "Recover Your Username | RMR Benefits",
    description: "Recover your RMR Benefits username securely.",
  },
};

export default function ForgotUsernameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
