import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { FontAwesome as Icon } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';
import Button from '../../components/common/Button';

const OrderConfirmationScreen = ({ route, navigation }) => {
  const { orderDetails } = route.params;

  const handleBackToHome = () => {
    navigation.navigate('Home');
  };

  const InfoRow = ({ label, value, bold = false }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, bold && styles.boldText]}>{value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon */}
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Icon name="check" size={60} color={COLORS.white} />
          </View>
          <Text style={styles.successTitle}>Order Placed Successfully!</Text>
          <Text style={styles.successMessage}>
            Thank you for your order. We'll send you a confirmation email shortly.
          </Text>
        </View>

        {/* Order Details */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="file-text" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Order Details</Text>
          </View>

          <InfoRow label="Order Number" value={orderDetails.orderNumber} bold />
          <InfoRow label="Order Date" value={orderDetails.orderDate} />
        </View>

        {/* Shipping Address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Shipping Address</Text>
          </View>

          <InfoRow label="Name" value={orderDetails.fullName} />
          <InfoRow label="Phone" value={orderDetails.phone} />
          <InfoRow label="Address" value={orderDetails.address} />
          <InfoRow
            label="Location"
            value={`${orderDetails.city}, ${orderDetails.state} - ${orderDetails.pincode}`}
          />
        </View>

        {/* Payment Summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="credit-card" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Payment Summary</Text>
          </View>

          <InfoRow
            label="Subtotal"
            value={`$${orderDetails.subtotal.toFixed(2)}`}
          />
          <InfoRow label="GST (18%)" value={`$${orderDetails.gst.toFixed(2)}`} />
          <InfoRow label="CGST (9%)" value={`$${orderDetails.cgst.toFixed(2)}`} />
          <InfoRow label="SGST (9%)" value={`$${orderDetails.sgst.toFixed(2)}`} />
          <InfoRow
            label="Delivery Charge"
            value={`$${orderDetails.deliveryCharge.toFixed(2)}`}
          />

          <View style={styles.divider} />

          <InfoRow
            label="Total Amount"
            value={`$${orderDetails.total.toFixed(2)}`}
            bold
          />
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="money" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Payment Method</Text>
          </View>

          <View style={styles.paymentMethod}>
            <Icon name="money" size={24} color={COLORS.success} />
            <Text style={styles.paymentMethodText}>Cash on Delivery</Text>
          </View>
        </View>

        {/* Order Status */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Icon name="truck" size={20} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Order Status</Text>
          </View>

          <View style={styles.statusContainer}>
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, styles.statusActive]} />
              <Text style={styles.statusText}>Order Placed</Text>
            </View>
            <View style={styles.statusLine} />
            <View style={styles.statusItem}>
              <View style={styles.statusDot} />
              <Text style={[styles.statusText, styles.statusInactive]}>
                Processing
              </Text>
            </View>
            <View style={styles.statusLine} />
            <View style={styles.statusItem}>
              <View style={styles.statusDot} />
              <Text style={[styles.statusText, styles.statusInactive]}>
                Shipped
              </Text>
            </View>
            <View style={styles.statusLine} />
            <View style={styles.statusItem}>
              <View style={styles.statusDot} />
              <Text style={[styles.statusText, styles.statusInactive]}>
                Delivered
              </Text>
            </View>
          </View>
        </View>

        <Button
          title="Continue Shopping"
          onPress={handleBackToHome}
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SIZES.padding,
    paddingTop: SIZES.paddingLarge * 2,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: SIZES.marginLarge * 2,
  },
  successIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.marginLarge,
    ...SHADOWS.large,
  },
  successTitle: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SIZES.marginSmall,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: SIZES.paddingLarge,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.margin,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
    paddingBottom: SIZES.marginSmall,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  cardTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: SIZES.marginSmall,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.marginSmall,
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    flex: 1,
  },
  infoValue: {
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  boldText: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SIZES.margin,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.paddingSmall,
  },
  paymentMethodText: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SIZES.margin,
  },
  statusContainer: {
    paddingVertical: SIZES.paddingSmall,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.lightGray,
    marginRight: SIZES.margin,
  },
  statusActive: {
    backgroundColor: COLORS.success,
  },
  statusText: {
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  statusInactive: {
    color: COLORS.textTertiary,
    fontWeight: '400',
  },
  statusLine: {
    width: 2,
    height: 24,
    backgroundColor: COLORS.lightGray,
    marginLeft: 7,
    marginVertical: 4,
  },
  button: {
    marginTop: SIZES.marginLarge,
    marginBottom: SIZES.paddingLarge,
  },
});

export default OrderConfirmationScreen;