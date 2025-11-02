import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';

const CartSummary = ({ subtotal, gst, cgst, sgst, deliveryCharge, total }) => {
  const SummaryRow = ({ label, value, bold = false }) => (
    <View style={styles.row}>
      <Text style={[styles.label, bold && styles.boldText]}>{label}</Text>
      <Text style={[styles.value, bold && styles.boldText]}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Summary</Text>
      
      <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
      <SummaryRow label="GST (18%)" value={`$${gst.toFixed(2)}`} />
      <SummaryRow label="CGST (9%)" value={`$${cgst.toFixed(2)}`} />
      <SummaryRow label="SGST (9%)" value={`$${sgst.toFixed(2)}`} />
      <SummaryRow label="Delivery Charge" value={`$${deliveryCharge.toFixed(2)}`} />
      
      <View style={styles.divider} />
      
      <SummaryRow label="Total" value={`$${total.toFixed(2)}`} bold />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  title: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SIZES.margin,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.marginSmall,
  },
  label: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  boldText: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SIZES.margin,
  },
});

export default CartSummary;