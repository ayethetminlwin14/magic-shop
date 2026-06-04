import { useMemo } from "react";
import SvgStarIcon from "../common/SvgStarIcon";
import SvgEmptyStar from "../common/SvgEmptyStar";

const Rating = ({ rating }) => {
  // Calculate the number of filled stars
  const ratingNumber = useMemo(() => {
    return Array(Math.max(0, Math.min(5, Math.floor(Number(rating) || 0))));
  }, [rating]);
  return (
    <div className="flex items-center">
      {/* Filled Stars */}
      {ratingNumber?.map((_, index) => (
        <SvgStarIcon key={index} />
      ))}
      {/* Empty Stars */}
      {new Array(5 - ratingNumber?.length).fill().map((_, index) => (
        <SvgEmptyStar key={"empty-" + index} />
      ))}
      <p className="px-2 text-gray-500">{rating}</p>
    </div>
  );
};

export default Rating;
