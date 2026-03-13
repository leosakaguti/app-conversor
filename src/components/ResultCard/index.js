import { Text, View } from "react-native";
import { styles } from "./styles";

export function ResultCard({
  exchangeRate,
  result,
  fromCurrency,
  toCurrency,
  currencies,
}) {
  if (!result || !exchangeRate) return null;

  const fromSymbol = currencies.find(
    (currency) => currency.code === fromCurrency,
  ).symbol;
  const toSymbol = currencies.find(
    (currency) => currency.code === toCurrency,
  ).symbol;

  return (
    <View style={styles.container}>
      <Text style={styles.resultCardText}>Resultado:</Text>
      <Text style={styles.amount}>
        {toSymbol} {result}
      </Text>
      <Text style={styles.rate}>
        {fromSymbol} 1.00 = {toSymbol} {exchangeRate.toFixed(4)}
      </Text>
    </View>
  );
}
