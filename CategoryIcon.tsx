// app/components/CategoryIcon.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getCategoryInfo, CategoryId } from '@/constants/categories';
import { tokens } from '@/theme/tokens';

interface CategoryIconProps {
  category: CategoryId;
  size?: number;
  showBackground?: boolean;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  size = 32,
  showBackground = true,
}) => {
  const categoryInfo = getCategoryInfo(category);

  return (
    <View
      style={[
        styles.container,
        showBackground && {
          backgroundColor: `${categoryInfo.color}20`,
          width: size * 1.5,
          height: size * 1.5,
        },
      ]}
    >
      <MaterialCommunityIcons
        name={categoryInfo.icon as any}
        size={size}
        color={categoryInfo.color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: tokens.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
