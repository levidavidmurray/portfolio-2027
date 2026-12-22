import Header from "@/components/Header";
import HomePanel from "@/components/HomePanel";

export default function PortfolioLayout({ children }: { children: React.ReactNode; }) {
  return (
    <div className="flex flex-col flex-1 w-full max-w-312 mx-auto max-xl:pt-6 xl:pt-12">
      <Header />

      <div className="separator my-6" />

      <main className="flex gap-x-8">
        <HomePanel className="max-w-90 max-md:hidden" />

        <div className="w-full">
          {children}
        </div>
      </main>
    </div>
  );
}