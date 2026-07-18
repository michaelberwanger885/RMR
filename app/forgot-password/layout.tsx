import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Your Password | RMR Benefits",
  description: "Forgot your RMR Benefits password? Reset it securely in a few steps to regain access to your account and benefits.",
  openGraph: {
    title: "Reset Your Password | RMR Benefits",
    description: "Securely reset your RMR Benefits account password.",
  },
  twitter: {
    title: "Reset Your Password | RMR Benefits",
    description: "Securely reset your RMR Benefits account password.",
  },
};

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
