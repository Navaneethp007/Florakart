export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

export const formatCurrency = (amount, currency = '$') => {
  return `${currency}${amount.toFixed(2)}`;
};

export const calculateTax = (amount, rate) => {
  return amount * rate;
};

export const calculateTotal = (subtotal, taxes, deliveryCharge) => {
  return subtotal + taxes + deliveryCharge;
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};