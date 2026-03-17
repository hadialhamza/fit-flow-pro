import Container from "@/components/ui/Container";
import AuthHeader from "./_components/AuthHeader";


export const metadata = {
  title: "Auth",
  description: "Login or create your FitFlow Pro account",
};

export default function AuthLayout({ children }) {
  return (
    <Container className="flex flex-col min-h-screen">
      <AuthHeader />
      <div className="flex-1 w-full bg-background text-foreground overflow-hidden flex justify-center items-center gap-14 p-4">
        {children}
      </div>
    </Container>
  );
}
