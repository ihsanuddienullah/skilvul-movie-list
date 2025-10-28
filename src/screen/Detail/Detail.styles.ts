import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    marginBottom: 24,
    paddingHorizontal: 16,
    backgroundColor: "#242424",
  },
  flexContainer: {
    flex: 1,
    flexDirection: "row",
    marginBottom: 12,
  },
  boldText: {
    color: "#FFD605",
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 550,
  },
  ratingSection: {
    paddingTop: 12,
  },
  ratingBadge: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#303030",
    marginRight: 8,
    marginTop: 8,
    borderRadius: 8,
  },
  ratingText: {
    color: "white",
  },
});

export default styles;