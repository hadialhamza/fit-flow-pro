import Container from "@/components/ui/Container";
import AuthHeader from "./_components/AuthHeader";
import AuthClientWrapper from "./_components/AuthClientWrapper";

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
