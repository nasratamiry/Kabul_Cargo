"use client";

import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import {
  Globe,
  Layers,
  Package,
  Headphones,
} from "lucide-react";
import { useTranslations } from "next-intl";

const STATS = [
  { key: "networkStat1", Icon: Globe },
  { key: "networkStat2", Icon: Layers },
  { key: "networkStat3", Icon: Package },
  { key: "networkStat4", Icon: Headphones },
] as const;

function WorldMapIllustration() {
  return (
    <div className="relative flex h-full min-h-[320px] items-center justify-center lg:min-h-[420px]">
      <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50/80 to-white">
        <svg
          viewBox="0 0 400 220"
          className="h-full w-full object-contain opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle glow behind map */}
          <defs>
            <radialGradient
              id="glow"
              cx="50%"
              cy="50%"
              r="50%"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgb(12, 81, 76)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="rgb(12, 81, 76)" stopOpacity="0" />
            </radialGradient>
            <filter id="dot-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Simplified continent outlines - minimal corporate style */}
          <path
            d="M60 80 Q90 60 130 75 Q150 95 145 120 Q130 150 100 155 Q70 150 55 120 Q50 100 60 80"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
          <path
            d="M180 50 Q230 40 280 55 Q310 75 305 100 Q290 125 250 130 Q200 120 175 95 Q165 70 180 50"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
          <path
            d="M320 80 Q350 70 370 95 Q375 125 355 150 Q330 165 300 155 Q275 140 270 110 Q272 85 320 80"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
          <path
            d="M85 160 Q120 145 165 155 Q200 170 210 195 Q195 210 160 205 Q120 195 90 175 Q80 165 85 160"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
          <path
            d="M230 155 Q270 148 310 165 Q340 185 330 210 Q300 218 260 208 Q220 195 215 175 Q218 160 230 155"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />

          {/* Connection lines - network style */}
          <line
            x1="95"
            y1="115"
            x2="200"
            y2="90"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
          <line
            x1="200"
            y1="90"
            x2="340"
            y2="110"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
          <line
            x1="125"
            y1="165"
            x2="250"
            y2="175"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
          <line
            x1="200"
            y1="90"
            x2="250"
            y2="175"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <line
            x1="95"
            y1="115"
            x2="125"
            y2="165"
            stroke="rgb(12, 81, 76)"
            strokeWidth="1"
            strokeOpacity="0.35"
          />

          {/* Connection dots - key hubs */}
          <circle
            cx="95"
            cy="115"
            r="5"
            fill="rgb(12, 81, 76)"
            opacity="0.6"
            filter="url(#dot-glow)"
          />
          <circle
            cx="200"
            cy="90"
            r="6"
            fill="rgb(12, 81, 76)"
            opacity="0.8"
            filter="url(#dot-glow)"
          />
          <circle
            cx="340"
            cy="110"
            r="5"
            fill="rgb(12, 81, 76)"
            opacity="0.6"
            filter="url(#dot-glow)"
          />
          <circle
            cx="125"
            cy="165"
            r="5"
            fill="rgb(12, 81, 76)"
            opacity="0.6"
            filter="url(#dot-glow)"
          />
          <circle
            cx="250"
            cy="175"
            r="5"
            fill="rgb(12, 81, 76)"
            opacity="0.6"
            filter="url(#dot-glow)"
          />
        </svg>
      </div>
    </div>
  );
}

export default function NetworkSection() {
  const t = useTranslations("home");

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white to-primary-50/30 py-20"
      aria-labelledby="network-section-title"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left: Map - order first on mobile */}
          <div className="opacity-0 animate-fade-up [animation-fill-mode:forwards]" style={{ animationDelay: "0.1s" }}>
            <WorldMapIllustration />
          </div>

          {/* Right: Stats card */}
          <div className="opacity-0 animate-fade-up [animation-fill-mode:forwards]" style={{ animationDelay: "0.2s" }}>
            <div
              className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
            >
              <h2
                id="network-section-title"
                className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
              >
                {t("networkSectionTitle")}
              </h2>

              <ul className="mt-8 space-y-6">
                {STATS.map(({ key, Icon }) => (
                  <li
                    key={key}
                    className="flex items-center gap-4 text-neutral-700"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="text-base font-medium">{t(key)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center rounded-full bg-[rgb(12,81,76)] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-primary-600 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  {t("requestQuote")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
