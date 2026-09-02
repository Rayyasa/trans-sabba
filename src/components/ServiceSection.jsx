import React from "react";
import Image from "next/image";
import ocean from "../assets/images/Mask group.png";
import air from "../assets/images/Rectangle 101.png";
import domestic from "../assets/images/Rectangle 102.png";
import project from "../assets/images/Rectangle 105.png";
import charter from "../assets/images/Rectangle 106.png";
import customs from "../assets/images/Rectangle 125.png";

const SERVICES = [
  { label: "Ocean Freight", imageSrc: ocean },
  { label: "Air Freight", imageSrc: air },
  { label: "Domestic Logistic", imageSrc: domestic },
  { label: "Project Cargo", imageSrc: project },
  { label: "Charter Vessel", imageSrc: charter },
  { label: "Customs Clearance", imageSrc: customs },
];

// Placeholder client names — swap each `logoSrc` for an actual logo image
// (or keep `name` as a text fallback) once the real assets are available.
const CLIENTS = [
  { name: "VTP Logistics", logoSrc: null },
  { name: "Kawan Lama Solution", logoSrc: null },
  { name: "Sumber Aneka Karya Abadi", logoSrc: null },
  { name: "VTP Logistics", logoSrc: null },
  { name: "Kawan Lama Solution", logoSrc: null },
  { name: "VTP Logistics", logoSrc: null },
  { name: "Kawan Lama Solution", logoSrc: null },
  { name: "Sumber Aneka Karya Abadi", logoSrc: null },
  { name: "VTP Logistics", logoSrc: null },
  { name: "Kawan Lama Solution", logoSrc: null },
];

export default function ServicesTrustedSection({
  servicesDescription = "We provide fast, secure, and efficient logistics solutions, backed by a global network and extensive experience in the freight forwarding industry.",
  allServicesLabel = "All Services",
  onAllServices,
  ourClientLabel = "Our Client",
  onOurClient,
}) {
  return (
    <section
      className="w-full pt-16 pb-20 px-6"
      style={{
        background:
          "linear-gradient(to bottom, #F9F9F9 0%, #1760A2 50%, #08243C 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Services card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SERVICES.map(({ label, imageSrc }, index) => (
              <div
                key={index}
                className="relative aspect-[418/284] max-h-56 rounded-2xl overflow-hidden group"
              >
                <Image
                  src={imageSrc}
                  alt={label}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Black gradient overlay — rises to cover more of the card on hover */}
                <div
                  className="absolute inset-x-0 bottom-0 h-2/5 group-hover:h-full transition-all duration-500 ease-out"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                  }}
                />

                <div className="absolute bottom-3 left-3 right-3 text-white text-[32px] font-light btn-text">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-black text-[20px] text-inter font-extralight leading-relaxed">
            {servicesDescription}
          </p>

          <button
            type="button"
            onClick={onAllServices}
            className="mt-4 px-6 py-2.5 rounded-full bg-[#DF0303] text-white text-[20px] font-medium btn-text transition-colors"
          >
            {allServicesLabel}
          </button>
        </div>

        {/* Trusted By */}
        <div className="mt-20 text-center">
          <h3 className="text-white text-inter text-[40px]  mb-8">
            Trusted By
          </h3>

          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-8 items-center">
              {CLIENTS.map((client, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-12"
                >
                  {client.logoSrc ? (
                    <img
                      src={client.logoSrc}
                      alt={client.name}
                      className="max-h-10 max-w-[120px] object-contain"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-gray-500 text-center">
                      {client.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOurClient}
            className="mt-8 px-6 py-2.5 rounded-full bg-[#DF0303] btn-text text-white text-[20px] font-medium transition-colors"
          >
            {ourClientLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
