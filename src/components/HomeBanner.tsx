"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Title } from "./ui/text";
import Link from "next/link";

type BannerImage = { src: string; alt?: string; text?:string; priority?: boolean };

const BannerImages: BannerImage[] = [
  { src: "/images/banners/banner-1.jpg", alt: "Banner Image 1", text: "Lorem ipsum dolor sit, amet", priority: true },
  { src: "/images/banners/banner-2.jpg", alt: "Banner Image 2", text: "consectetur adipisicing elit.", },
  { src: "/images/banners/banner-3.jpg", alt: "Banner Image 3", text: "Maxime, quo?", },
];

export function HomeBanner({ images = BannerImages }: { images?: BannerImage[] }) {
  // plugin di-ref supaya stabil (tidak re-init tiap render)
  const autoplayRef = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  const [api, setApi] = React.useState<CarouselApi | null>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [count, setCount] = React.useState(images.length);

  // re-sync kalau api siap ATAU jumlah slide berubah
  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrentIndex(api.selectedScrollSnap());

    const onSelect = () => setCurrentIndex(api.selectedScrollSnap());
    const onReInit = () => {
      setCount(api.scrollSnapList().length);
      setCurrentIndex(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    api.on("reInit", onReInit);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onReInit);
    };
  }, [api, images.length]);

  const scrollToIndex = (i: number) => {
    if (!api) return;
    const last = count - 1;
    const target = i < 0 ? last : i > last ? 0 : i;
    api.scrollTo(target);
  };

  return (
    <div className="relative mx-auto mt-3 max-w-7xl lg:mt-3">
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        plugins={[autoplayRef.current]}
        onMouseEnter={autoplayRef.current.stop}
        onMouseLeave={autoplayRef.current.reset}
        className="w-full"
      >
        <CarouselContent>
          {images.map((img, index) => (
            <CarouselItem key={index}>
              <Card className="border-0 h-[300px] mx-4 md:h-[380px] md:mx-0 shadow-none bg-light-cream p-0 mt-4">
                <CardContent className="relative h-full max-h-[500px] p-0 overflow-hidden rounded-2xl">
                  <Image
                    src={img.src}
                    alt={img.alt ?? `Slide ${index + 1}`}
                    fill
                    sizes="100vw"
                    priority={img.priority ?? index === 0}
                    className="object-cover"
                  />
                  <div className="absolute top-[35%] left-1/10 w-48 md:w-[350px] h-[100px] space-y-5">
                    <Title className=" text-black  md:text-4xl items-center">
                        {img?.text}
                    </Title>
                    <Link href={"/shop"} className="">
                        <Button variant="default" className="w-30 h-10 bg-dark-green text-white hover:bg-dark-green/90 hoverEffect">
                        Shop Now
                        </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Panah overlay */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-3">
        <Button
          type="button"
          onClick={() => scrollToIndex(currentIndex - 1)}
          variant="ghost"
          className="pointer-events-auto rounded-full w-14 h-14 p-0 bg-transparent hover:bg-transparent shadow-none"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-10 h-10" strokeWidth={1} />
        </Button>
        <Button
          type="button"
          onClick={() => scrollToIndex(currentIndex + 1)}
          variant="ghost"
          className="pointer-events-auto rounded-full w-14 h-14 p-0 bg-transparent hover:bg-transparent shadow-none"
          aria-label="Next slide"
        >
          <ChevronRight className="w-10 h-10" strokeWidth={1} />
        </Button>
      </div>

      {/* Dots */}
      <div className="pointer-events-none absolute bottom-12 left-0 right-0 z-20 flex justify-center gap-2">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 w-2.5 rounded-full ${
              currentIndex === i ? "bg-black" : "bg-white/70"
            }`}
            style={{ pointerEvents: "auto" }}
          />
        ))}
      </div>
    </div>
  );
}

export default HomeBanner;
