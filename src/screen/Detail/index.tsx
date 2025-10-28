import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { RouteProp } from "@react-navigation/native";
import styles from "./Detail.styles";
import useCustom from "./Detail.hooks";

type ParamList = {
  Detail: { movieId: string };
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
        source={{ uri: data.movieData?.Poster }}
      />
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Title: </Text>
        <Text>{data.movieData.Title}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Genre: </Text>
        <Text>{data.movieData.Genre}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Year: </Text>
        <Text>{data.movieData.Year}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Director: </Text>
        <Text>{data.movieData.Director}</Text>
      </View>
      <View style={styles.flexContainer}>
        <Text style={styles.boldText}>Plot: </Text>
        <Text>{data.movieData.Plot}</Text>
      </View>
      <Text style={styles.boldText}>Rating: </Text>
      <ScrollView horizontal>
        {data.movieData.Ratings.map((item) => (
          <View style={styles.ratingBadge} key={item.Source}>
            <Text style={styles.ratingText}>{item.Source}</Text>
            <Text style={styles.ratingText}>{item.Value}</Text>
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
};

export default Detail;
