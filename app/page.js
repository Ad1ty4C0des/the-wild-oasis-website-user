import Image from "next/image";
import Link from "next/link";
import bg from "@/public/bg.png";
import { getCabins } from "./_lib/data-service";
import FeaturedCabinCard from "./_components/FeaturedCabinCard";
import HeroAir from "./_components/HeroAir";

export default async function Home() {
  const cabins = await getCabins();
  const featuredCabins = cabins?.slice(0, 3) || [];

  return (
    <>
      {/* Hero: the headline on the left, the valley hung as a print on the right */}
      <section className="air">
        <HeroAir />
        <div className="max-w-container mx-auto px-gutter py-2xl md:py-3xl grid grid-cols-1 md:grid-cols-12 gap-cols items-center md:min-h-[calc(100svh-72px)]">
          <div className="md:col-span-6 stagger">
            <h1>Escape the noise. Reconnect with nature.</h1>
            <p className="lead mt-lg text-ink-2">
              Secluded timber cabins where raw nature meets sophisticated
              design.
            </p>
            <div className="mt-xl">
              <Link href="/cabins" className="btn">
                Explore cabins
              </Link>
            </div>
          </div>

          <figure className="md:col-span-6 m-0 settle">
            <div className="print">
              <div className="print-image aspect-[4/3]">
                <Image
                  src={bg}
                  fill
                  placeholder="blur"
                  quality={80}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="photo object-cover"
                  alt="Mountains and forests with luxury cabins"
                  priority
                />
              </div>
              <figcaption className="mt-sm flex items-baseline justify-between gap-md text-sm">
                <span className="text-ink">The Wild Oasis</span>
                {cabins?.length > 0 && (
                  <span className="text-pencil num">
                    {cabins.length} cabins
                  </span>
                )}
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Featured cabins: one large print beside two smaller ones */}
      {featuredCabins.length > 0 && (
        <section>
          <div className="max-w-container mx-auto px-gutter py-section-s">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-cols items-end mb-2xl" data-reveal>
              <h2 className="md:col-span-6">Curated sanctuaries</h2>
              <div className="md:col-span-5 md:col-start-8">
                <p>
                  Each cabin is uniquely designed to harmonize with its
                  surroundings, offering uncompromised comfort in the wild.
                </p>
                <Link href="/cabins" className="link inline-block mt-md">
                  View all cabins
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-cols">
              <div className="md:col-span-7">
                <FeaturedCabinCard cabin={featuredCabins[0]} large={true} />
              </div>
              {featuredCabins.length > 1 && (
                <div className="md:col-span-5 grid grid-cols-1 gap-xl content-start">
                  {featuredCabins.slice(1).map((cabin, i) => (
                    <FeaturedCabinCard cabin={cabin} key={cabin.id} revealDelay={(i + 1) * 110} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
