import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 24,
  },
  resultCardText: {
    color: colors.textSecondary,
    fontSize: 17,
  },
  amount: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "bold",
  },
  rate: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
