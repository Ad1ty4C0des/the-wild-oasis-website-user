import Image from "next/image";
import Link from "next/link";

// A cabin photograph with its wall label beneath; zooms gently on hover, rises in on scroll.
function CabinCard({ cabin, aspect = "aspect-[4/3]", sizes, priority = false, revealDelay = 0 }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;
  const price = regularPrice - discount;

  return (
    <Link
      href={`/cabins/${id}`}
      className="group block h-full text-ink no-underline rounded-bubble"
      data-reveal
      style={{ "--reveal-delay": `${revealDelay}ms` }}
    >
      <article className="flex flex-col h-full">
        <div className={`photo-tile photo-zoom ${aspect}`}>
            <Image
              src={image}
              fill
              sizes={sizes ?? "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
              priority={priority}
              alt={`Cabin ${name}`}
              className="photo object-cover"
            />
        </div>

        <div className="mt-md flex items-baseline justify-between gap-md">
          <h3 className="text-title">
            <span className="draw-underline">Cabin {name}</span>
          </h3>
          <p className="num shrink-0 text-ink">
            {discount > 0 && (
              <span className="text-muted line-through mr-xs">
                ${regularPrice}
              </span>
            )}
            ${price}
            <span className="text-muted text-sm"> a night</span>
          </p>
        </div>
        <p className="wall-label mt-2xs">Up to {maxCapacity} guests</p>
      </article>
    </Link>
  );
}

export default CabinCard;
