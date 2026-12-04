import SectionHeading from "@/components/SectionHeading";

/* Icons: they take their color from the surrounding text (currentColor). */

function Icon({ size = 26, children }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const MonitorIcon = () => (
  <Icon>
    <rect x="2" y="4" width="20" height="13" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </Icon>
);

const LifebuoyIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4" />
    <path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" />
  </Icon>
);

const CameraIcon = () => (
  <Icon size={20}>
    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
    <circle cx="12" cy="13" r="3.5" />
  </Icon>
);

/* Each card's color scheme. Orange text uses accent-strong for contrast. */
const tones = {
  green: { iconBox: "bg-green/10 text-green", eyebrow: "text-green" },
  accent: {
    iconBox: "bg-accent/12 text-accent-strong",
    eyebrow: "text-accent-strong",
  },
};

const services = [
  {
    id: "design",
    tone: "green",
    icon: <MonitorIcon />,
    eyebrow: "Web design",
    title: "Designed for you.",
    description:
      "A website built around your business, not a template, so it looks like you and is easy to use.",
    points: [
      "Custom sites, built from scratch",
      "Accessible and mobile-friendly",
      "Refreshes for sites that feel dated",
    ],
    callout: "Need photos for your site? I can shoot those too.",
  },
  {
    id: "support",
    tone: "accent",
    icon: <LifebuoyIcon />,
    eyebrow: "Tech support",
    title: "Support that works with you.",
    description:
      "One person to call when the laptop, the inbox, or the new AI tool isn't cooperating.",
    points: [
      // A <span> keeps "Wi-Fi" from splitting across lines at the hyphen
      <>
        Laptops, accounts, email and{" "}
        <span className="whitespace-nowrap">Wi-Fi</span>
      </>,
      "Setting up and getting value from AI tools",
      "Ongoing help on a monthly retainer",
    ],
  },
];

export default function Services() {
  return (
    <section aria-labelledby="services-heading">
      <div className="page-container pb-18 lg:pb-28">
        <SectionHeading id="services-heading" className="mb-10">
          How I can help
        </SectionHeading>

        {/* One column on phones, two side by side from lg */}
        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service) => {
            const tone = tones[service.tone];
            return (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col gap-4 rounded-card border border-line bg-surface p-6 sm:p-10"
              >
                <div
                  className={`flex size-13 items-center justify-center rounded-2xl ${tone.iconBox}`}
                >
                  {service.icon}
                </div>

                <p
                  className={`text-caption font-bold tracking-eyebrow uppercase ${tone.eyebrow}`}
                >
                  {service.eyebrow}
                </p>

                <h3 className="font-display text-h3 text-heading">
                  {service.title}
                </h3>

                <p>{service.description}</p>

                <ul className="flex list-disc flex-col gap-1.5 pl-5">
                  {service.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                {service.callout && (
                  <p className="flex items-center gap-2.5 rounded-xl bg-sand px-4 py-3 text-small font-semibold text-heading">
                    <span className="shrink-0 text-green">
                      <CameraIcon />
                    </span>
                    {service.callout}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
