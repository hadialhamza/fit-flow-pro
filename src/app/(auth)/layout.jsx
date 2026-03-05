import AuthClientWrapper from "@/components/modules/auth/AuthClientWrapper";
import AuthHeader from "@/components/modules/auth/AuthHeader";
import Container from "@/components/ui/Container";

export const metadata = {
  title: "Auth",
  description: "Login or create your FitFlow Pro account",
};

export default function AuthLayout({ children }) {
  return (
    <Container className="flex flex-col min-h-screen">
      {/* Logo & Back Button via Client Component */}
      <AuthHeader />
      <AuthClientWrapper>{children}</AuthClientWrapper>
    </Container>
  );
}
