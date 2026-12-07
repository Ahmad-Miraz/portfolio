import { Navbar } from "@/components/Navbar";
import { PortfolioClient } from "@/components/PortfolioClient";
import { ReducedMotionProvider } from "@/components/ReducedMotionProvider";
import { ChatWidget } from "@/components/ChatWidget";

export default function HomePage() {
  return (
    <ReducedMotionProvider>
      <Navbar />
      <PortfolioClient />
      <ChatWidget />
    </ReducedMotionProvider>
  );
}
