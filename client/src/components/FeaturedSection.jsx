import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BlurCircle from "./BlurCircle";
import MovieCard from "./MovieCard";
import { dummyShowsData } from "../assets/assets";

const FeaturedSection = () => {
  const navigate = useNavigate();

  const goToMovies = () => {
    navigate("/movies");
    window.scrollTo(0, 0);
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden">

      <div className="relative flex items-center justify-between pt-20 pb-10">
        <BlurCircle top="0" right="-80px" color="bg-pink-500/30" />

        <p className="text-gray-300 font-medium text-lg">Now Showing</p>

        <button
          onClick={goToMovies}
          className="group flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
        >
          View All
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
        {dummyShowsData.slice(0, 4).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <div className="flex justify-center mt-20">
        <button
          onClick={goToMovies}
          className="px-10 py-3 text-sm bg-pink-500 hover:bg-pink-600 transition rounded-md font-medium cursor-pointer"
        >
          Show more
        </button>
      </div>

    </div>
  );
};

export default FeaturedSection;