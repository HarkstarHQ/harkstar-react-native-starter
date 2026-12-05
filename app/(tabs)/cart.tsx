import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { analytics } from '@/analytics';
import { useCart } from '@/cart';
import { formatPrice } from '@/products';
import { colors, ui } from '@/theme';

export default function CartScreen() {
  const cart = useCart();
  const [placed, setPlaced] = useState<string | null>(null);

  const checkOut = () => {
    analytics.checkoutStarted(cart.lines, cart.total);
    // Your payment flow goes here. The purchase event follows a payment that went through.
    const orderId = `order-${Date.now()}`;
    analytics.purchased(orderId, cart.lines, cart.total);
    cart.clear();
    setPlaced(orderId);
  };

  if (cart.lines.length === 0) {
    return (
      <ScrollView style={ui.page} contentContainerStyle={ui.content}>
        {placed ? (
          <View style={ui.card}>
            <Text style={ui.strong}>Thank you. Your order is placed.</Text>
            <Text style={ui.hint}>
              Sent as a purchase event, {placed}. A campaign counts it as a conversion when it
              follows the campaign's push.
            </Text>
          </View>
        ) : (
          <Text style={ui.body}>Your cart is empty.</Text>
        )}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={ui.page} contentContainerStyle={ui.content}>
      <View style={ui.card}>
        {cart.lines.map(({ product, quantity }) => (
          <View key={product.id} style={styles.line}>
            <Text style={styles.emoji}>{product.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={ui.strong}>{product.name}</Text>
              <Text style={ui.hint}>
                {quantity} × {formatPrice(product.price)}
              </Text>
            </View>
            <Pressable onPress={() => cart.remove(product)} hitSlop={8}>
              <Text style={styles.remove}>Remove</Text>
            </Pressable>
          </View>
        ))}
        <View style={[styles.line, styles.total]}>
          <Text style={[ui.strong, { flex: 1 }]}>Total</Text>
          <Text style={ui.strong}>{formatPrice(cart.total)}</Text>
        </View>
      </View>

      <Pressable style={ui.button} onPress={checkOut}>
        <Text style={ui.buttonText}>Check out</Text>
      </Pressable>

      <View style={[ui.card, { backgroundColor: colors.brandWash }]}>
        <Text style={ui.strong}>Try the abandoned cart</Text>
        <Text style={ui.hint}>
          Leave without checking out and close the app. A campaign that sends to people who did
          add_to_cart and no purchase brings you back here: its link, harkstarshop://cart, opens this
          screen.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  emoji: { fontSize: 28 },
  remove: { color: colors.brand, fontWeight: '600' },
  total: { borderTopWidth: 1, borderTopColor: colors.line, marginTop: 4, paddingTop: 12 },
});
