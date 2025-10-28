import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 24,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  image: {
    width: "100%",
    height: 550,
  },
  title: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    color: "#FFD605",
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "rgba(48, 48, 48, 0.8)",
  },
  badgeText: {
    color: "#FFF",
    marginLeft: 5,
  },
});

export default styles;