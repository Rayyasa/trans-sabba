import {
  Users,
  BadgeCheck,
  TrendingUp,
  Globe2,
  Clock,
  FileCheck2,
} from "lucide";

const REASONS = [
  {
    label: ["Experienced", "Team"],
    icon: Users,
    imageSrc: "/images/why-us/experienced-team.jpg",
  },
  {
    label: ["Reliable", "Services"],
    icon: BadgeCheck,
    imageSrc: "/images/why-us/reliable-services.jpg",
  },
  {
    label: ["Competitive", "Pricing"],
    icon: TrendingUp,
    imageSrc: "/images/why-us/competitive-pricing.jpg",
  },
  {
    label: ["Global", "Network"],
    icon: Globe2,
    imageSrc: "/images/why-us/global-network.jpg",
  },
  {
    label: ["Fast", "Delivery"],
    icon: Clock,
    imageSrc: "/images/why-us/fast-delivery.jpg",
  },
  {
    label: ["Customs", "Expert"],
    icon: FileCheck2,
    imageSrc: "/images/why-us/customs-expert.jpg",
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
    <section className="w-full bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
          Why {companyName} <span className="text-red-600">{companyHighlight}</span>{" "}
          {companyRest}?
        </h2>

        {/* Reason cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {REASONS.map(({ label, icon: Icon, imageSrc }, index) => (
            <div
              key={index}
              className="relative aspect-[3/4.3] rounded-2xl overflow-hidden group"
            >
              <img
                src={imageSrc}
                alt={label.join(" ")}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />

              <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                {/* <Icon className="w-4.5 h-4.5 text-white" strokeWidth={1.75} /> */}
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white text-sm font-medium leading-snug">
                {label.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Description + CTA */}
        <div className="mt-8 text-center">
          <p className="max-w-2xl mx-auto text-gray-500 text-sm leading-relaxed">
            {description}
          </p>
          <button
            type="button"
            onClick={onLearnMore}
            className="mt-5 px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}