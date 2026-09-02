import React from "react";
import Image from "next/image";
import icon1 from "../assets/images/image 4.png";
import icon2 from "../assets/images/image 4-1.png";
import icon3 from "../assets/images/image 4-2.png";
import icon4 from "../assets/images/image 4-3.png";
import icon5 from "../assets/images/image 4-4.png";
import icon6 from "../assets/images/image 4-5.png";
import photo1 from "../assets/images/Rectangle 61.png";
import photo2 from "../assets/images/Rectangle 61-1.png";
import photo3 from "../assets/images/Rectangle 61-2.png";
import photo4 from "../assets/images/Rectangle 61-3.png";
import photo5 from "../assets/images/Rectangle 61-4.png";
import photo6 from "../assets/images/Rectangle 61-5.png";

const REASONS = [
  {
    label: ["Experienced", "Team"],
    iconSrc: icon1,
    imageSrc: photo1,
  },
  {
    label: ["Reliable", "Services"],
    iconSrc: icon2,
    imageSrc: photo2,
  },
  {
    label: ["Competitive", "Pricing"],
    iconSrc: icon3,
    imageSrc: photo3,
  },
  {
    label: ["Global", "Network"],
    iconSrc: icon4,
    imageSrc: photo4,
  },
  {
    label: ["Fast", "Delivery"],
    iconSrc: icon5,
    imageSrc: photo5,
  },
  {
    label: ["Customs", "Expert"],
    iconSrc: icon6,
    // TODO: only 5 Rectangle photos were found in src/assets/images —
    // add a 6th photo (e.g. "Rectangle 61-5.png") and import/reference it here.
    imageSrc: photo6,
  },
];

export default function WhyUsSection({
  companyName = "Trans",
  companyHighlight = "Sabba",
  companyRest = "Global",
  description = "We provide fast, secure, and efficient logistics solutions, backed by a global network and extensive experience in the freight forwarding industry.",
  buttonLabel = "Learn More",
  onLearnMore,
}) {
  return (
    <section className="w-full bg-gray-50 py-16 px-6 h-[765px]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-3xl font-medium text-black text-inter mb-8">
          Why {companyName}{" "}
          <span className="text-[#DF0303]">{companyHighlight}</span>{" "}
          {companyRest}?
        </h2>

        {/* Reason cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {REASONS.map(({ label, iconSrc, imageSrc }, index) => (
            <div
              key={index}
              className="relative aspect-[189.72/475.69] rounded-2xl overflow-hidden group"
            >
              <Image
                src={imageSrc}
                alt={label.join(" ")}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />

              <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                <Image
                  src={iconSrc}
                  alt=""
                  width={189.72}
                  height={189.72}
                  className="w-5 h-5 object-contain"
                />
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white text-[20px] font-medium leading-snug text-inter">
                {label.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Description + CTA */}
        <div className="mt-8 text-center">
          <p className="max-w-2xl mx-auto text-black text-[20px] leading-relaxed text-inter">
            {description}
          </p>
          <button
            type="button"
            onClick={onLearnMore}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#DF0303]  text-white text-[20px] font-medium transition-colors btn-text"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
