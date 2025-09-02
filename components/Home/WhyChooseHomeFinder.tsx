// components/WhyChooseHomeFinder.tsx

import Image, { StaticImageData } from "next/image";
import flash from "@/public/image/flash.png";
import layers from "@/public/image/layers.png";
import searching from "@/public/image/searching.png";
import shield from "@/public/image/shield.png";

interface Feature {
  icon: StaticImageData;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: shield,
    title: "Trust first",
    description:
      "A simple and trusted platform that connects buyers and sellers.",
  },
  {
    icon: layers,
    title: "Easy Navigation",
    description: "Effortless property listing and searching.",
  },
  {
    icon: flash,
    title: "Fast Access",
    description: "Quick access to real opportunities.",
  },
  {
    icon: searching,
    title: "All in one place",
    description: "Everything you need to close your deal in one place.",
  },
];

const WhyChooseHomeFinder = () => {
  return (
    <section className="max-w-6xl mx-auto text-center">
      <h2 className="text-5xl sm:text-3xl font-bold text-titles">
        Why Choose HomeFinder?
      </h2>
      <p className="text-titles text-sm sm:text-base">
        We make finding and buying your dream home easier than ever before
      </p>

      <div className="flex justify-center gap-x-16 mt-[90px]">
        {features.map((feature, idx) => (
          <div key={idx} className="w-[260px]">
            <div className="mx-auto mb-4 size-[197px] rounded-full bg-primary flex items-center justify-center">
              <Image
                src={feature.icon}
                alt={feature.title + " icon"}
                width={80}
                height={80}
                className="object-contain invert"
              />
            </div>
            <h3 className="font-bold text-[24px] text-titles mt-[10px] mb-[10px]">
              {feature.title}
            </h3>
            <p className="text-titles text-[19px] ">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseHomeFinder;
