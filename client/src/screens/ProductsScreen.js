import React, { useState, useEffect } from "react";
import { View, FlatList, Button, Modal } from "react-native";
import { getProducts, deleteProduct } from "../api";
import ProductItem from "../components/ProductItem";
import ProductForm from "./ProductForm";

export default function ProductsScreen() {
  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setModalVisible(true);
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setModalVisible(true);
  };

  const handleSave = () => {
    setModalVisible(false);
    fetchProducts();
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Agregar producto" onPress={handleCreate} />
      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ProductItem
            product={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        <View style={{ padding: 20 }}>
          <ProductForm product={editingProduct} onSave={handleSave} />
          <Button title="Cancelar" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}
