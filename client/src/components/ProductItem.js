import { View, Text, Button, StyleSheet } from "react-native";

export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{product.name} - ${product.price}</Text>
      <View style={styles.buttons}>
        <Button title="Editar" onPress={() => onEdit(product)} />
        <Button title="Eliminar" onPress={() => onDelete(product._id)} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 5, padding: 10, borderWidth: 1, borderRadius: 5 },
  text: { fontSize: 16, marginBottom: 5 },
  buttons: { flexDirection: "row", justifyContent: "space-between" },
});
