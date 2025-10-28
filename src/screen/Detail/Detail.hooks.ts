import React, { useMemo } from "react";
import MOVIES_DATA from "../../data/movies.json";

interface Props {
  movieId: number;
}

const useCustom = ({ movieId }: Props) => {
  const movieData = useMemo(() => MOVIES_DATA.movies.find((movie) => movie.id === movieId), [movieId]);

  return {
    data: {
      movieData
    },
    methods: {},
  };
};

export default useCustom;
