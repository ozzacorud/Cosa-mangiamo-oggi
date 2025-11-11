// app/components/EmptyState.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { tokens } from '@/theme/tokens';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  action?: {
    label: string;
    onPress: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name={icon as any}
        size={64}
        color={tokens.colors.gray[300]}
      />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {action && (
        <Button
          mode="contained"
          onPress={action.onPress}
          style={styles.button}
        >
          {action.label}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: tokens.spacing.xl,
  },
  title: {
    fontSize: tokens.typography.sizes.xl,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
    marginTop: tokens.spacing.lg,
    textAlign: 'center',
  },
  description: {
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.sm,
    textAlign: 'center',
    maxWidth: 280,
  },
  button: {
    marginTop: tokens.spacing.lg,
  },
});
