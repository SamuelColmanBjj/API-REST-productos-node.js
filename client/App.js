import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import ProductsScreen from "./src/screens/ProductsScreen";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ProductsScreen />
    </SafeAreaView>
  );
}
