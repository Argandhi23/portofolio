import { RouteWipe } from '@/components/motion/RouteWipe';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { ChatWidget } from '@/components/public/ChatWidget';
import { VisitorTracker } from '@/components/public/VisitorTracker';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrollProvider>
      <VisitorTracker />
      {children}
      <ChatWidget />
      <RouteWipe />
    </SmoothScrollProvider>
  );
}
