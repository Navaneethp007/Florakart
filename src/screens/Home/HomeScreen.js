// screens/home/HomeScreen.jsx
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import { PRODUCTS, CATEGORIES } from '../../constants/data';
import ProductBanner from '../../components/product/ProductBanner';
import ProductCard from '../../components/product/ProductCard';
import Input from '../../components/common/Input';
import useCartStore from '../../store/useCartStore';
import useAuthStore from '../../store/useAuthStore';

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const addToCart = useCartStore((state) => state.addToCart);
  const getCartCount = useCartStore((state) => state.getCartCount);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const cartCount = getCartCount();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleLogout = () => {
    logout();
    navigation.replace('Auth');
  };

  const renderHeader = () => (
    <View>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <FontAwesome name="user-circle" size={40} color={COLORS.primary} />
          </View>
          <View style={styles.greetingContainer}>
            <Text style={styles.greetingLabel}>Welcome back,</Text>
            <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
          </View>
        </View>
        <TouchableOpacity 
          onPress={handleLogout} 
          style={styles.logoutButton}
          activeOpacity={0.7}
        >
          <FontAwesome name="sign-out" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      {/* Banner */}
      <ProductBanner />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          icon="search"
          variant="filled"
        />
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                selectedCategory === item.name && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(item.name)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.categoryIconWrapper,
                selectedCategory === item.name && styles.categoryIconWrapperActive,
              ]}>
                <FontAwesome
                  name={item.icon}
                  size={18}
                  color={selectedCategory === item.name ? COLORS.white : COLORS.primary}
                />
              </View>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item.name && styles.categoryTextActive,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Products Header */}
      <View style={styles.productsHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </Text>
          <Text style={styles.productCount}>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
          </Text>
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <FontAwesome name="filter" size={16} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
            onAddToCart={handleAddToCart}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false} 
      />

      {/* Floating Cart Button */}
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
          activeOpacity={0.9}
        >
          <FontAwesome name="shopping-cart" size={24} color={COLORS.white} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
        </TouchableOpacity>
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: 100,
  },
   row: {
    justifyContent: 'space-between',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: SIZES.space4,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.space6,
    marginTop: SIZES.space4,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: SIZES.space3,
  },
  greetingContainer: {
    justifyContent: 'center',
  },
  greetingLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textTertiary,
    fontWeight: FONTS.weights.regular,
  },
  userName: {
    fontSize: SIZES.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: SIZES.radiusMedium,
    backgroundColor: COLORS.dangerBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    marginBottom: SIZES.space6,
  },
  categoriesContainer: {
    marginBottom: SIZES.space6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.space4,
  },
  sectionTitle: {
    fontSize: SIZES.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.semiBold,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.space4,
    paddingVertical: SIZES.space3,
    borderRadius: SIZES.radiusLarge,
    backgroundColor: COLORS.surface,
    marginRight: SIZES.space3,
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOWS.xs,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    ...SHADOWS.small,
  },
  categoryIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: SIZES.radiusMedium,
    backgroundColor: COLORS.primaryTransparent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.space2,
  },
  categoryIconWrapperActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryText: {
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.semiBold,
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.space4,
  },
  productCount: {
    fontSize: SIZES.sm,
    color: COLORS.textTertiary,
    marginTop: SIZES.space1,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: SIZES.radiusMedium,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cartButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 64,
    height: 64,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.large,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.danger,
    borderRadius: SIZES.radiusFull,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    fontWeight: FONTS.weights.bold,
  },
});

export default HomeScreen;