import TextExpander from "./TextExpander";
import Image from "next/image";
import Reservation from "./Reservation";
import { Suspense } from "react";
import Spinner from "./Spinner";

const amenities = [
  "High-speed WiFi",
  "Private hot tub",
  "Chef's kitchen",
  "Indoor fireplace",
  "Free parking",
  "Pet friendly",
  "Air conditioning",
  "Mountain view",
  "Private deck",
];

function Cabin({ cabin }) {
  const { name, maxCapacity, regularPrice, discount, image, description } =
    cabin;

  const facts = [
    ["Guests", `Up to ${maxCapacity}`],
    [
      "Bedrooms",
      maxCapacity <= 2 ? "1 bed" : maxCapacity <= 4 ? "2 beds" : "3 beds",
    ],
    ["Bathrooms", maxCapacity <= 2 ? "1 bath" : "2 baths"],
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-cols gap-y-2xl">
      {/* Left: the print, the name, the facts, the description */}
      <div className="lg:col-span-7">
        <figure className="print m-0 settle">
          <div className="print-image aspect-[4/3]">
            <Image
              src={image}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="photo object-cover"
              alt={`Cabin ${name}`}
            />
          </div>
          <figcaption className="mt-sm flex items-baseline justify-between gap-md text-sm">
            <span className="text-ink">Cabin {name}</span>
            <span className="text-pencil">Sleeps {maxCapacity}</span>
          </figcaption>
        </figure>

        <h1 className="mt-2xl">Cabin {name}</h1>

        <dl className="ruled mt-xl grid grid-cols-1">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 py-sm">
              <dt className="text-muted">{label}</dt>
              <dd className="m-0 text-ink">{value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-2 py-sm">
            <dt className="text-muted">Price</dt>
            <dd className="m-0 text-ink num">
              ${regularPrice - discount}
              {discount > 0 && (
                <span className="line-through text-muted ml-xs">
                  ${regularPrice}
                </span>
              )}
              <span className="text-muted"> a night</span>
            </dd>
          </div>
        </dl>

        <section className="mt-2xl" data-reveal>
          <h2 className="text-title font-normal tracking-normal">
            About this space
          </h2>
          <p className="dropcap mt-md text-ink-2">
            <TextExpander>{description}</TextExpander>
          </p>
        </section>

        <section className="mt-2xl" data-reveal>
          <h2 className="text-title font-normal tracking-normal">Amenities</h2>
          <ul className="ruled mt-md grid grid-cols-1 sm:grid-cols-2 sm:[&>*]:border-t sm:[&>*]:border-rule sm:[&>*:nth-child(-n+2)]:border-t-0">
            {amenities.map((item) => (
              <li key={item} className="py-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Right: the booking card, held in view */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-[96px] rise">
          <Suspense fallback={<Spinner />}>
            <Reservation cabin={cabin} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

export default Cabin;
