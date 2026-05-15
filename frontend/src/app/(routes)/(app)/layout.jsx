import Banner from "@/shared/components/common/banner";
import Navbar from "@/shared/components/common/navbar";

export default function HomeLayout({ children }) {
  return (
    <>
      <Banner />
      <div className="flex flex-col w-11/12 mx-auto">
        <Navbar />
        {children}
      </div>
    </>
  );
}
