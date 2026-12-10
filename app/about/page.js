import image1 from "@/public/about-1.jpg";
import image2 from "@/public/about-2.jpg";
import Image from "next/image";
import Link from "next/link";
import { getCabins } from "../_lib/data-service";
import HeroAir from "../_components/HeroAir";

export const revalidate = 86400;

export const metadata = {
  title: "About",
};

const principles = [
  {
    title: "Architectural harmony",
    body: "Every cabin is designed to whisper, not shout, sitting lightly upon the earth.",
  },
  {
    title: "Digital detox",
    body: "We deliberately design our spaces to encourage disconnection from screens and reconnection with the rhythms of the natural world.",
  },
  {
    title: "Radical sustainability",
    body: "Operating entirely off-grid, utilizing solar power, rainwater harvesting, and composting systems. We aim to leave the land better than we found it.",
  },
];

export default async function Page() {
  // Kept from the original page: the cabin data is fetched here.
  // eslint-disable-next-line no-unused-vars
  const cabins = await getCabins();

  return (
    <>
      {/* Opening: the statement beside the forest print */}
      <section className="air">
        <HeroAir />
        <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl pb-section-s grid grid-cols-1 md:grid-cols-12 gap-cols items-center">
          <div className="md:col-span-6 lg:col-span-5 stagger">
            <h1>Return to nature.</h1>
            <p className="lead mt-lg">
              We believe in the profound power of stillness. The Wild Oasis was
              born from a desire to create sanctuaries where the modern world
              falls away, leaving only the raw beauty of the wilderness and the
              space to breathe.
            </p>
          </div>
          <figure className="md:col-span-6 lg:col-start-7 m-0 settle">
            <div className="print">
              <div className="print-image aspect-[4/3]">
                <Image
                  src={image1}
                  placeholder="blur"
                  quality={80}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt="Misty forest at dawn"
                  className="photo object-cover"
                />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Philosophy: one sentence set large, the principles as a ruled list */}
      <section className="bg-paper-2">
        <div className="max-w-container mx-auto px-gutter py-section-s">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-cols items-baseline" data-reveal>
            <h2 className="md:col-span-4">Our philosophy</h2>
            <p className="md:col-span-7 md:col-start-6 font-display font-light text-2xl md:text-3xl text-ink-2 tracking-[var(--tracking-statement)] leading-[1.2] max-w-[28ch]">
              Luxury is not found in excess, but in the perfection of the
              essential.
            </p>
          </div>

          <ol className="ruled mt-2xl grid grid-cols-1">
            {principles.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` }}
                className="grid grid-cols-1 md:grid-cols-12 gap-x-cols gap-y-xs py-lg"
              >
                <span className="md:col-span-1 font-display text-xl text-muted num">
                  {i + 1}
                </span>
                <h3 className="md:col-span-4">{item.title}</h3>
                <p className="md:col-span-6 md:col-start-7">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Heritage: the family print with its wall text */}
      <section>
        <div className="max-w-container mx-auto px-gutter py-section-s grid grid-cols-1 md:grid-cols-12 gap-cols items-center">
          <figure className="md:col-span-7 m-0" data-reveal>
            <div className="print">
              <div className="print-image aspect-[3/2]">
                <Image
                  src={image2}
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  alt="Wild Oasis team"
                  className="photo object-cover"
                />
              </div>
            </div>
          </figure>
          <div className="md:col-span-4 md:col-start-9" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <h2 className="text-section">Family heritage since 1962</h2>
            <p className="mt-lg">
              Managed by our family for over 60 years, where tradition meets
              tranquility.
            </p>
            <Link href="/cabins" className="btn mt-xl">
              Explore our luxury cabins
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
