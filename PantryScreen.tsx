// app/screens/PantryScreen.tsx
import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Card, FAB, Searchbar, Chip } from 'react-native-paper';
import { tokens } from '@/theme/tokens';
import { usePantry } from '@/hooks/usePantry';
import { CategoryIcon } from '@/components/CategoryIcon';
import { EmptyState } from '@/components/EmptyState';
import { CATEGORY_LIST } from '@/constants/categories';

export const PantryScreen = () => {
  const { items, loading, getItemsByCategory } = usePantry('demo-group-id');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const itemsByCategory = getItemsByCategory();
  
  const filteredCategories = selectedCategory
    ? { [selectedCategory]: itemsByCategory[selectedCategory] || [] }
    : itemsByCategory;

  const filteredItems = Object.entries(filteredCategories).reduce((acc, [cat, items]) => {
    const filtered = items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) {
      acc[cat] = filtered;
    }
    return acc;
  }, {} as Record<string, typeof items>);

  if (!loading && items.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="food-apple"
          title="Dispensa vuota"
          description="Inizia aggiungendo prodotti dalla lista della spesa o scansionando un codice a barre"
          action={{
            label: 'Aggiungi prodotto',
            onPress: () => console.log('Add item'),
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Cerca nella dispensa..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchBar}
        />
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilter}
        contentContainerStyle={styles.categoryFilterContent}
      >
        <Chip
          selected={!selectedCategory}
          onPress={() => setSelectedCategory(null)}
          style={styles.categoryChip}
        >
          Tutti
        </Chip>
        {CATEGORY_LIST.map((cat) => (
          <Chip
            key={cat.id}
            selected={selectedCategory === cat.id}
            onPress={() => setSelectedCategory(cat.id)}
            style={styles.categoryChip}
          >
            {cat.name}
          </Chip>
        ))}
      </ScrollView>

      {/* Items by Category */}
      <ScrollView style={styles.itemsContainer}>
        {Object.entries(filteredItems).map(([category, categoryItems]) => (
          <View key={category} style={styles.categorySection}>
            <View style={styles.categorySectionHeader}>
              <CategoryIcon category={category as any} size={24} />
              <Text style={styles.categoryTitle}>
                {CATEGORY_LIST.find((c) => c.id === category)?.name}
              </Text>
              <Text style={styles.categoryCount}>({categoryItems.length})</Text>
            </View>

            {categoryItems.map((item) => {
              const isExpiringSoon = item.expiry_date
                ? new Date(item.expiry_date) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
                : false;

              return (
                <Card key={item.id} style={styles.itemCard}>
                  <Card.Content style={styles.itemContent}>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemQuantity}>
                        {item.quantity} {item.unit || 'pz'}
                      </Text>
                      {item.expiry_date && (
                        <Text
                          style={[
                            styles.itemExpiry,
                            isExpiringSoon && styles.itemExpiryWarning,
                          ]}
                        >
                          {isExpiringSoon ? '⚠️ ' : ''}
                          Scade: {new Date(item.expiry_date).toLocaleDateString('it-IT')}
                        </Text>
                      )}
                    </View>
                  </Card.Content>
                </Card>
              );
            })}
          </View>
        ))}
      </ScrollView>

      {/* FAB Actions */}
      <FAB.Group
        open={false}
        visible
        icon="plus"
        actions={[
          {
            icon: 'barcode-scan',
            label: 'Scansiona',
            onPress: () => console.log('Scan barcode'),
          },
          {
            icon: 'pencil',
            label: 'Manuale',
            onPress: () => console.log('Add manual'),
          },
        ]}
        onStateChange={() => {}}
        fabStyle={styles.fab}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.backgroundSecondary,
  },
  searchContainer: {
    padding: tokens.spacing.md,
    backgroundColor: tokens.colors.background,
  },
  searchBar: {
    elevation: 0,
    backgroundColor: tokens.colors.gray[100],
  },
  categoryFilter: {
    backgroundColor: tokens.colors.background,
    paddingVertical: tokens.spacing.sm,
  },
  categoryFilterContent: {
    paddingHorizontal: tokens.spacing.md,
  },
  categoryChip: {
    marginRight: tokens.spacing.sm,
  },
  itemsContainer: {
    flex: 1,
  },
  categorySection: {
    marginTop: tokens.spacing.md,
  },
  categorySectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    backgroundColor: tokens.colors.background,
  },
  categoryTitle: {
    fontSize: tokens.typography.sizes.lg,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
    marginLeft: tokens.spacing.sm,
    flex: 1,
  },
  categoryCount: {
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  itemCard: {
    marginHorizontal: tokens.spacing.md,
    marginTop: tokens.spacing.sm,
    borderRadius: tokens.borderRadius.md,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: tokens.typography.sizes.base,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
  },
  itemQuantity: {
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.xs,
  },
  itemExpiry: {
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.xs,
  },
  itemExpiryWarning: {
    color: tokens.colors.warning,
    fontWeight: '600',
  },
  fab: {
    backgroundColor: tokens.colors.primary[500],
  },
});
