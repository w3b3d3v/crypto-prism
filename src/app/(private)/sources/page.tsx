import { FilterSection } from "@/modules/sources/ui/filter-section";

const Page = () => {
  return (
    <div className="flex flex-col sm:gap-4 sm:py-4 mt-20 px-8">
      <main className="mx-auto w-full px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold mb-5">Sources</h1>
        <FilterSection />
      </main>
    </div>
  );
};

export default Page;
