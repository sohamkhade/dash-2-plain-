import MainLayout from "@/layouts/MainLayout";
import Image from "next/image";

export default function Home() {
  return (
    <MainLayout>
      <div className="mt-2">
        <p className="text-2xl text-center p"> Hello, World</p>
      </div>
    </MainLayout>
  );
}
