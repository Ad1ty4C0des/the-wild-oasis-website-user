import CabinCard from "./CabinCard";

// The featured print on the home page: same print and label, a larger hang.
function FeaturedCabinCard({ cabin, large = false, revealDelay = 0 }) {
  return (
    <CabinCard
      cabin={cabin}
      revealDelay={revealDelay}
      aspect={large ? "aspect-[4/3] md:aspect-square" : "aspect-[16/10]"}
      sizes={large ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
    />
  );
}

export default FeaturedCabinCard;
