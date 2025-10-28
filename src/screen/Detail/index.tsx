import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { RouteProp } from "@react-navigation/native";
import styles from "./Detail.styles";
import useCustom from "./Detail.hooks";

type ParamList = {
  Detail: { movieId: number };
};

const Detail = ({ route }: { route: RouteProp<ParamList, "Detail"> }) => {
  const { movieId } = route.params;
  const { data } = useCustom({ movieId });

  if (!data.movieData) {
    return <Text>Movie Not Found!</Text>;
  }

  return (
    <ScrollView>
      <Image
        resizeMode="contain"
        style={styles.image}
        source={{ uri: data.movieData?.poster }}
      />
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Title: </Text>
        <Text>{data.movieData.title}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Genre: </Text>
        <Text>{data.movieData.genre}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Year: </Text>
        <Text>{data.movieData.year}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Director: </Text>
        <Text>{data.movieData.director}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Plot: </Text>
        <Text>{data.movieData.plot}</Text>
      </View>
      <Text style={styles.boldText}>Rating: {data.movieData.rating}</Text>
    </ScrollView>
  );
};

export default Detail;
