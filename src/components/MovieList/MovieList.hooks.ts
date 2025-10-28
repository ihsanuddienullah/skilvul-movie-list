import { useCallback, useState } from "react";
import MOVIES_DATA from "../../data/movies.json";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { IMovie } from "../../utils/types";

type RootStackParamList = {
  Detail: { movieId: string };
};

const useCustom = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [moviesData] = useState<IMovie[]>(MOVIES_DATA);

  const handleClickMovie = useCallback((item: IMovie) => {
    navigation.navigate("Detail", { movieId: item.imdbID })
  }, [navigation]);

  return {
    data: {
      moviesData,
    },
    methods: {
      handleClickMovie
    }
  };
};

export default useCustom;
