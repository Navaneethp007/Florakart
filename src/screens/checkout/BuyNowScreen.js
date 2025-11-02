import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { FontAwesome as Icon } from '@expo/vector-icons'
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import CartSummary from '../../components/cart/CartSummary';
import useAuthStore from '../../store/useAuthStore';
import { TAX_RATES, DELIVERY_CHARGE } from '../../constants/data';

const BuyNowScreen = ({ route, navigation }) => {
  const { product, quantity } = route.params;
  const user = useAuthStore((state) => state.user);

  const subtotal = product.price * quantity;
  const gst = subtotal * TAX_RATES.GST;
  const cgst = subtotal * TAX_RATES.CGST;
  const sgst = subtotal * TAX_RATES.SGST;
  const total = subtotal + gst + cgst + sgst + DELIVERY_CHARGE;

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setShippingInfo({ ...shippingInfo, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!shippingInfo.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!shippingInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(shippingInfo.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!shippingInfo.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!shippingInfo.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!shippingInfo.state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!shippingInfo.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(shippingInfo.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;

    setLoading(true);

    // Simulate order placement
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OrderConfirmation', {
        orderDetails: {
          ...shippingInfo,
          product,
          quantity,
          subtotal,
          gst,
          cgst,
          sgst,
          deliveryCharge: DELIVERY_CHARGE,
          total,
          orderNumber: `ORD${Date.now()}`,
          orderDate: new Date().toLocaleDateString(),
        },
      });
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Now</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Product Summary */}
        <View style={styles.productSection}>
          <View style={styles.sectionHeader}>
            <Icon name="shopping-bag" size={20} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Product Details</Text>
          </View>

          <View style={styles.productCard}>
            <Image source={product.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>
                {product.name}
              </Text>
              <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
              <Text style={styles.productQuantity}>Quantity: {quantity}</Text>
            </View>
          </View>
        </View>

        {/* Shipping Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Shipping Information</Text>
          </View>

          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={shippingInfo.fullName}
            onChangeText={(text) => updateField('fullName', text)}
            error={errors.fullName}
            icon="user"
          />

          <Input
            label="Phone Number"
            placeholder="Enter your phone number"
            value={shippingInfo.phone}
            onChangeText={(text) => updateField('phone', text)}
            error={errors.phone}
            icon="phone"
            keyboardType="phone-pad"
          />

          <Input
            label="Address"
            placeholder="Enter your address"
            value={shippingInfo.address}
            onChangeText={(text) => updateField('address', text)}
            error={errors.address}
            icon="home"
            multiline
            numberOfLines={3}
          />

          <View style={styles.row}>
            <Input
              label="City"
              placeholder="City"
              value={shippingInfo.city}
              onChangeText={(text) => updateField('city', text)}
              error={errors.city}
              containerStyle={styles.halfInput}
            />

            <Input
              label="State"
              placeholder="State"
              value={shippingInfo.state}
              onChangeText={(text) => updateField('state', text)}
              error={errors.state}
              containerStyle={styles.halfInput}
            />
          </View>

          <Input
            label="Pincode"
            placeholder="Enter pincode"
            value={shippingInfo.pincode}
            onChangeText={(text) => updateField('pincode', text)}
            error={errors.pincode}
            icon="map-pin"
            keyboardType="numeric"
          />
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="credit-card" size={20} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Payment Method</Text>
          </View>

          <View style={styles.paymentOption}>
            <Icon name="money" size={24} color={COLORS.success} />
            <Text style={styles.paymentText}>Cash on Delivery</Text>
            <Icon name="check-circle" size={24} color={COLORS.success} />
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="file-text" size={20} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Order Summary</Text>
          </View>

          <CartSummary
            subtotal={subtotal}
            gst={gst}
            cgst={cgst}
            sgst={sgst}
            deliveryCharge={DELIVERY_CHARGE}
            total={total}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>
        <Button
          title="Place Order"
          onPress={handlePlaceOrder}
          loading={loading}
          style={styles.placeOrderButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    padding: SIZES.padding,
  },
  productSection: {
    marginBottom: SIZES.marginLarge,
  },
  section: {
    marginBottom: SIZES.marginLarge,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: SIZES.marginSmall,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radiusSmall,
    resizeMode: 'cover',
  },
  productInfo: {
    flex: 1,
    marginLeft: SIZES.margin,
    justifyContent: 'center',
  },
  productName: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  productQuantity: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    flex: 1,
    marginRight: SIZES.marginSmall,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: COLORS.success,
    ...SHADOWS.small,
  },
  paymentText: {
    flex: 1,
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SIZES.margin,
  },
  footer: {
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    ...SHADOWS.medium,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  totalLabel: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  totalAmount: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  placeOrderButton: {
    width: '100%',
  },
});

export default BuyNowScreen;