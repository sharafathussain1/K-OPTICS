import { Button } from "@/components/ui/button";
import Header from "./component/header";
import Navbar from "./component/navbar";
import CarouselSize from "./shadcn/carosel";
import Hero from "./component/hero";
import Lense from "./component/lense";

export default function Home() {
  return (
    <div className="w-screen flex flex-col  ">
      <Navbar />
      <Header />
      <CarouselSize />
      <div className="flex justify-center items-center">
        <Button className=" p-3 w-[130px]">shop now</Button>
      </div>
      <Hero />
      <Lense />
    </div>
  );
}
