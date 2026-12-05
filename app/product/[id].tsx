import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { analytics } from '@/analytics';
import { useCart } from '@/cart';
import { findProduct, formatPrice } from '@/products';
import { colors, ui } from '@/theme';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = findProduct(id);
  const cart = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) analytics.productViewed(product);
  }, [product]);

  if (!product) {
    return (
      <View style={[ui.page, ui.content]}>
        <Text style={ui.body}>This product isn't in the shop any more.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={ui.page} contentContainerStyle={ui.content}>
      <View style={[styles.art, { backgroundColor: product.tint }]}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <View style={{ gap: 6 }}>
        <Text style={ui.title}>{product.name}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Text style={ui.body}>{product.description}</Text>
      </View>
      <Pressable
        style={ui.button}
        onPress={() => {
          cart.add(product);
          setAdded(true);
        }}
      >
        <Text style={ui.buttonText}>Add to cart</Text>
      </Pressable>
      {added && (
        <Link href="/cart" asChild>
          <Pressable style={ui.secondaryButton}>
            <Text style={ui.secondaryButtonText}>Added. Go to cart ({cart.count})</Text>
          </Pressable>
        </Link>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  art: { aspectRatio: 1.2, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 96 },
  price: { fontSize: 18, fontWeight: '600', color: colors.brand },
});
