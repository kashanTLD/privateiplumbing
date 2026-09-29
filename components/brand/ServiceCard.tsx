import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

const sizes = "(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 28vw";

export function ServiceCard({
  service,
  index,
  priority = false,
}: {
  service: Service;
  index: number;
  priority?: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  const href = getServiceHref(service);

  return (
    <article
      data-card
      className="group relative h-[58vh] w-[78vw] shrink-0 snap-center overflow-hidden bg-panel sm:w-[52vw] lg:h-[62vh] lg:w-[28vw]"
    >
      <Link href={href} className="absolute inset-0 z-10" aria-label={`View ${service.name}`}>
        <span className="sr-only">{service.name}</span>
      </Link>

      <div data-card-photo className="absolute inset-y-0 left-[-10%] h-full w-[120%] overflow-hidden">
        <Image
          src={service.image}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-110"
        />
      </div>
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/15"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gold/0 transition-colors duration-500 group-hover:bg-gold/18"
      />

      <div className="relative flex h-full flex-col justify-between p-7 lg:p-9">
        <span
          data-card-line
          className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase"
        >
          {number}
        </span>

        <div>
          <h3 className="overflow-hidden">
            <span
              data-card-title
              className="block font-display text-[clamp(2.25rem,3.4vw,3.4rem)] leading-[0.86] font-extrabold tracking-[-0.01em] text-paper uppercase"
            >
              {service.name}
            </span>
          </h3>
          <p
            data-card-line
            className="mt-4 max-w-88 text-sm leading-relaxed text-paper/80"
          >
            {service.summary}
          </p>
          {service.caseTitle ? (
            <p data-card-line className="mt-4 font-serif text-sm text-gold italic">
              {service.caseTitle}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
