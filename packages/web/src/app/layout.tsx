import './globals.css';

export const metadata = {
  title: 'HealTest – Self-Healing E2E Tests',
  description: 'AI-powered vision agent that watches your UI tests fail and auto-fixes them with PRs',
  keywords: 'playwright,E2E,testing,AId,auto-fix,devops',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-background">
        {children}
      </body>
    </html>
  );
}