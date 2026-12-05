"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import { Avatar } from "@/components/ui/kit";
import SectionHeading from "./SectionHeading";
import "swiper/css";
import "swiper/css/pagination";

const avatar = (n) => `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(n)}`;

// static section, as required
const testimonials = [
  { name: "Ayesha Rahman", role: "Creator, water pump project", quote: "We reached our goal in five weeks. Seeing every contribution reviewed and approved made supporters trust us from day one." },
  { name: "Nadia Karim", role: "Supporter", quote: "I love that my credits come straight back if a contribution is rejected. Backing small projects feels safe here." },
  { name: "Tanvir Hasan", role: "Creator, braille kit", quote: "Setting up my campaign took ten minutes. The dashboard shows exactly who pledged and how much I can withdraw." },
  { name: "Maya Chen", role: "Creator, mural trail", quote: "Our neighbourhood painted twelve walls thanks to strangers who believed in the idea. The updates and notifications kept everyone involved." },
  { name: "Omar Faruk", role: "Supporter", quote: "Buying credits was quick and the progress bars make it easy to see which campaigns need a final push." },
  { name: "Daniel Okafor", role: "Creator, health van", quote: "The withdrawal process is clear and fair. I always knew how many credits were mine and what they were worth in dollars." },
];

export default function Testimonials() {
  return (
    <section className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Testimonials" title="Loved by creators and" highlight="supporters" />
        <Swiper
          className="testi-swiper !pb-12"
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name} className="!h-auto">
              <figure className="card flex h-full flex-col p-7">
                <Quote size={26} className="mb-3 text-accent" />
                <blockquote className="flex-1 text-sm leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar src={avatar(t.name)} name={t.name} size={44} />
                  <span><b className="block text-sm">{t.name}</b><span className="text-xs text-muted">{t.role}</span></span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
