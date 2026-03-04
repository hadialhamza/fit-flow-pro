import AuthClientWrapper from "@/components/modules/auth/AuthClientWrapper";
import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Auth",
  description: "Login or create your FitFlow Pro account",
};

export default function AuthLayout({ children }) {
  return (
    <Container className="flex flex-col min-h-screen">
      {/* Logo & Back Button */}
      <div className="flex items-center justify-center md:justify-between w-full p-4">
        <Logo variant="full" />
        <Link href="/">
          <Button
            className="hidden md:flex text-muted-foreground"
            variant="ghost"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPlacement="left"
          >
            Back to Home
          </Button>
        </Link>
      </div>
      <AuthClientWrapper>{children}</AuthClientWrapper>
    </Container>
  );
}
