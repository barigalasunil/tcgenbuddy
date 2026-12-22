import { BrandLoader } from "@/components/ui/brand-loader";

export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white text-gray-600 dark:bg-[#0d0d0d] dark:text-gray-300">
      <BrandLoader size={112} label="Loading TCGen-Buddy…" />
    </div>
  );
}
