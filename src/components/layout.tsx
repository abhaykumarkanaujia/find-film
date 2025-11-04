import Footer from "./footer";
import Header from "./header";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="relative flex-1 py-4">{children}</main>
      <Footer />
    </>
  );
}
