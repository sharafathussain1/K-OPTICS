import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export default function CarouselSize() {
  const images = [
    "/glasses1.jpg",
    "/glasses2.jpg",
    "/glasses3.jpg",
    "/glasses4.jpg",
    "/glasses5.jpg",
    "/glasses6.jpg",
    "/glasses7.jpeg",
    "/glasses8.jpg",
    "/glasses9 (2).jpg",
    "/glasses9.webp",
    "/1.avif",
    "/2.avif",
    "/3.avif",
    "/4.avif",
    "/5.avif",
  ];

  return (
    <div className="flex justify-center w-full ps-1 md:p-7 lg:p-8 relative my-7 ">
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem
              key={index}
              className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/4"
            >
              <div className=" h-[180px] md:h-[200px] lg:h-[300px] flex justify-center items-center rounded-sm">
                <Card className="h-full w-full gap-0 ">
                  <CardContent className="flex items-center justify-center w-full p-0 h-full">
                    <Image
                      className="w-full h-full object-cover rounded cursor-pointer "
                      src={src}
                      alt={`image ${index + 1} not found`}
                      height={170}
                      width={170}
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute  left-5 top-1/2 transform -translate-y-1/2 z-10" />
        <CarouselNext className="absolute right-6  top-1/2 transform -translate-y-1/2 z-10" />
      </Carousel>
    </div>
  );
}
