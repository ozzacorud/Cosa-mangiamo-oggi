// app/screens/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { tokens } from '@/theme/tokens';
import { useAuthStore } from '@/store/authStore';
import { usePantry } from '@/hooks/usePantry';
import { CategoryIcon } from '@/components/CategoryIcon';

interface DailyMeal {
  id: string;
  title: string;
  category: 'colazione' | 'pranzo' | 'cena';
  prep_time: number;
  difficulty: string;
  image_url?: string;
}

export const HomeScreen = () => {
  const user = useAuthStore((state) => state.user);
  const [dailyMeals, setDailyMeals] = useState<DailyMeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data for demo
  const { items: pantryItems, getExpiringItems } = usePantry('demo-group-id');
  const expiringItems = getExpiringItems(3);

  const loadDailyMeals = async () => {
    // Simula caricamento ricette giornaliere
    // In produzione: chiamata a AI service
    setTimeout(() => {
      setDailyMeals([
        {
          id: '1',
          title: 'Pancakes proteici',
          category: 'colazione',
          prep_time: 15,
          difficulty: 'Facile',
        },
        {
          id: '2',
          title: 'Pasta al pomodoro',
          category: 'pranzo',
          prep_time: 20,
          difficulty: 'Facile',
        },
        {
          id: '3',
          title: 'Salmone al forno',
          category: 'cena',
          prep_time: 30,
          difficulty: 'Media',
        },
      ]);
      setLoading(false);
      setRefreshing(false);
    }, 1000);
  };

  useEffect(() => {
    loadDailyMeals();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadDailyMeals();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tokens.colors.primary[500]} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>👋 Ciao, {user?.email?.split('@')[0]}</Text>
        <Text style={styles.subtitle}>Cosa cuciniamo oggi?</Text>
      </View>

      {/* Daily Meals */}
      {dailyMeals.map((meal) => (
        <Card key={meal.id} style={styles.mealCard}>
          <Card.Content>
            <View style={styles.mealHeader}>
              <Text style={styles.mealCategory}>
                {meal.category === 'colazione' && '🍳'}
                {meal.category === 'pranzo' && '🍝'}
                {meal.category === 'cena' && '🍽️'}
                {' ' + meal.category.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.mealTitle}>{meal.title}</Text>
            <Text style={styles.mealMeta}>
              {meal.prep_time} min · {meal.difficulty}
            </Text>
          </Card.Content>
          <Card.Actions>
            <Button mode="contained">Avvia</Button>
            <Button mode="outlined">Dettagli</Button>
          </Card.Actions>
        </Card>
      ))}

      {/* Expiring Items */}
      {expiringItems.length > 0 && (
        <Card style={styles.expiringCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>⚠️ DA CONSUMARE</Text>
            {expiringItems.slice(0, 3).map((item) => (
              <View key={item.id} style={styles.expiringItem}>
                <CategoryIcon category={item.category as any} size={24} />
                <View style={styles.expiringItemInfo}>
                  <Text style={styles.expiringItemName}>{item.name}</Text>
                  <Text style={styles.expiringItemDate}>
                    Scade {new Date(item.expiry_date!).toLocaleDateString('it-IT')}
                  </Text>
                </View>
              </View>
            ))}
            <Button mode="text" style={styles.expiringButton}>
              Trova ricette →
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Seasonal Recipes */}
      <Card style={styles.seasonalCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>🌿 STAGIONALE</Text>
          <Text style={styles.seasonalRecipe}>• Risotto agli asparagi</Text>
          <Text style={styles.seasonalRecipe}>• Insalata di fragole</Text>
          <Text style={styles.seasonalRecipe}>• Crema di piselli</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.backgroundSecondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: tokens.spacing.lg,
    backgroundColor: tokens.colors.background,
  },
  greeting: {
    fontSize: tokens.typography.sizes['2xl'],
    fontWeight: '700',
    color: tokens.colors.textPrimary,
  },
  subtitle: {
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.xs,
  },
  mealCard: {
    margin: tokens.spacing.md,
    marginBottom: 0,
    borderRadius: tokens.borderRadius.lg,
  },
  mealHeader: {
    marginBottom: tokens.spacing.sm,
  },
  mealCategory: {
    fontSize: tokens.typography.sizes.sm,
    fontWeight: '600',
    color: tokens.colors.primary[500],
  },
  mealTitle: {
    fontSize: tokens.typography.sizes.xl,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.xs,
  },
  mealMeta: {
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  expiringCard: {
    margin: tokens.spacing.md,
    borderRadius: tokens.borderRadius.lg,
    backgroundColor: '#FFF3CD',
  },
  sectionTitle: {
    fontSize: tokens.typography.sizes.base,
    fontWeight: '700',
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  expiringItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: tokens.spacing.md,
  },
  expiringItemInfo: {
    marginLeft: tokens.spacing.md,
    flex: 1,
  },
  expiringItemName: {
    fontSize: tokens.typography.sizes.base,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
  },
  expiringItemDate: {
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  expiringButton: {
    marginTop: tokens.spacing.sm,
  },
  seasonalCard: {
    margin: tokens.spacing.md,
    borderRadius: tokens.borderRadius.lg,
  },
  seasonalRecipe: {
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
});
