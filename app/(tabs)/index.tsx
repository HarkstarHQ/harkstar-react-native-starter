import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { formatPrice, products } from '@/products';
import { colors, ui } from '@/theme';

export default function ShopScreen() {
  return (
    <FlatList
      style={ui.page}
      contentContainerStyle={styles.grid}
      columnWrapperStyle={styles.row}
      data={products}
      numColumns={2}
      keyExtractor={(product) => product.id}
      ListHeaderComponent={
        <Text style={[ui.body, styles.intro]}>
          Open a product, add it to your cart, then leave. That's the moment an abandoned-cart
          campaign is for.
        </Text>
      }
      renderItem={({ item }) => (
        <Link href={`/product/${item.id}`} asChild>
          <Pressable style={styles.tile}>
            <View style={[styles.art, { backgroundColor: item.tint }]}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={ui.strong} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={ui.body}>{formatPrice(item.price)}</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  grid: { padding: 16, gap: 16 },
  row: { gap: 16 },
  intro: { marginBottom: 4 },
  tile: { flex: 1, gap: 4 },
  art: { aspectRatio: 1, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  emoji: { fontSize: 56 },
});
