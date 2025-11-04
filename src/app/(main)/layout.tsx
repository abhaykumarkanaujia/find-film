import Layout from "@/components/layout";

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className="relative flex min-h-screen flex-col bg-background"
      vaul-drawer-wrapper=""
    >
      <Layout>{children}</Layout>
    </div>
  );
}
