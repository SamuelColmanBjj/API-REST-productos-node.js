import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { createProduct, updateProduct } from "../api";

export default function ProductForm({ product, onSave }) {
  const [name, setName] = useState(product?.name || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");

  const handleSubmit = async () => {
    const data = { name, price: parseFloat(price) };
    if (product) {
      await updateProduct(product._id, data);
    } else {
      await createProduct(data);
    }
    onSave();
  };

  return (
    <View>
      <TextInput
        placeholder="Nombre del producto"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <TextInput
        placeholder="Precio"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <Button title={product ? "Actualizar" : "Crear"} onPress={handleSubmit} />
    </View>
  );
}
