import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Slider } from "swiper";
import { A11y } from "swiper/modules";
import { useRef } from "react";
import type { Inquiry } from "@/apollo/user/query";
import Catalog from "./Catalog";
import { PropertyCard } from "./Properties";

export default function PropertySlider({
  title,
  sort,
}: {
  title: string;
  sort: Inquiry["sort"];
}) {
  const slider = useRef<Slider | null>(null);
  return (
    <section aria-label={title}>
      <div className="heading">
        <h2>{title}</h2>
        <div className="controls">
          <Link href={"/property?sort=" + sort}>
            View all <ArrowRight size={18} />
          </Link>
          <IconButton
            aria-label={"Previous " + title}
            onClick={() => slider.current?.slidePrev()}
          >
            <ChevronLeft />
          </IconButton>
          <IconButton
            aria-label={"Next " + title}
            onClick={() => slider.current?.slideNext()}
          >
            <ChevronRight />
          </IconButton>
        </div>
      </div>
      <Catalog
        input={{ page: 1, limit: 5, sort, direction: "DESC", search: {} }}
      >
        {(items) =>
          items.length ? (
            <Swiper
              modules={[A11y]}
              rewind
              onSwiper={(s) => {
                slider.current = s;
              }}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                741: { slidesPerView: 2 },
                900: { slidesPerView: 3 },
              }}
            >
              {items.map((h) => (
                <SwiperSlide key={h.id}>
                  <PropertyCard home={h} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <p>No properties available.</p>
          )
        }
      </Catalog>
    </section>
  );
}
