import { StyleSheet } from "react-native";

export const colors = {
  background: "#1a1a2e",
  header: "#242444",
  surface: "#2a2a4a",
  primary: "#4fc3f7",
  text: "#ffffff",
  textSecondary: "#a0a0b0",
  alert: "#ff5252",
};

export const globalStyles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.background,
    padding: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  containerHorizontal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  containerVertical: {
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "center",
    gap: 2,
  },
  title: {
    fontSize: 20,
    color: colors.text,
    fontWeight: "bold",
  },
  header: {
    fontSize: 16,
    color: colors.text,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  secondaryText: {
    color: colors.textSecondary,
  },
  text: {
    color: colors.text,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#1e293b",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
});
