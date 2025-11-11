// app/screens/ProfileScreen.tsx
import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, List, Avatar, Button, Divider } from 'react-native-paper';
import { tokens } from '@/theme/tokens';
import { useAuthStore } from '@/store/authStore';

export const ProfileScreen = () => {
  const { user, signOut } = useAuthStore();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Avatar.Text
          size={80}
          label={user?.email?.[0].toUpperCase() || 'U'}
          style={styles.avatar}
        />
        <Text style={styles.userName}>{user?.email?.split('@')[0]}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      {/* Settings Sections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <List.Item
          title="Preferenze alimentari"
          description="Vegetariano, vegano, senza glutine..."
          left={(props) => <List.Icon {...props} icon="food-apple" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Dietary preferences')}
        />
        <List.Item
          title="Allergie"
          description="Gestisci le tue allergie alimentari"
          left={(props) => <List.Icon {...props} icon="alert-circle" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Allergies')}
        />
        <List.Item
          title="Obiettivi nutrizionali"
          description="Calorie, proteine, carboidrati..."
          left={(props) => <List.Icon {...props} icon="target" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Health goals')}
        />
      </View>

      <Divider style={styles.divider} />

      {/* Family Group */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>GRUPPO FAMILIARE</Text>
        <List.Item
          title="Il mio gruppo"
          description="3 membri"
          left={(props) => <List.Icon {...props} icon="account-group" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Family group')}
        />
        <List.Item
          title="Invita membri"
          description="Condividi dispensa e lista spesa"
          left={(props) => <List.Icon {...props} icon="account-plus" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Invite members')}
        />
      </View>

      <Divider style={styles.divider} />

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>IMPOSTAZIONI</Text>
        <List.Item
          title="Notifiche"
          description="Scadenze, suggerimenti, ricette"
          left={(props) => <List.Icon {...props} icon="bell" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Notifications')}
        />
        <List.Item
          title="Sincronizzazione"
          description="Cloud backup e sincronizzazione"
          left={(props) => <List.Icon {...props} icon="cloud-sync" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Sync settings')}
        />
        <List.Item
          title="Integrazione Health"
          description="Apple Health / Google Fit"
          left={(props) => <List.Icon {...props} icon="heart-pulse" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Health integration')}
        />
      </View>

      <Divider style={styles.divider} />

      {/* Statistics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>STATISTICHE</Text>
        <List.Item
          title="Cronologia ricette"
          description="Vedi le tue ricette cucinate"
          left={(props) => <List.Icon {...props} icon="history" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('History')}
        />
        <List.Item
          title="Sprechi evitati"
          description="2.5 kg questo mese"
          left={(props) => <List.Icon {...props} icon="chart-line" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Waste stats')}
        />
      </View>

      <Divider style={styles.divider} />

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ALTRO</Text>
        <List.Item
          title="Aiuto e supporto"
          left={(props) => <List.Icon {...props} icon="help-circle" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Help')}
        />
        <List.Item
          title="Privacy e termini"
          left={(props) => <List.Icon {...props} icon="shield-check" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Privacy')}
        />
        <List.Item
          title="Informazioni"
          description="Versione 1.0.0"
          left={(props) => <List.Icon {...props} icon="information" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('About')}
        />
      </View>

      {/* Sign Out Button */}
      <View style={styles.signOutContainer}>
        <Button
          mode="outlined"
          onPress={handleSignOut}
          textColor={tokens.colors.error}
          style={styles.signOutButton}
        >
          Esci dall'account
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.backgroundSecondary,
  },
  header: {
    alignItems: 'center',
    padding: tokens.spacing.xl,
    backgroundColor: tokens.colors.background,
  },
  avatar: {
    backgroundColor: tokens.colors.primary[500],
  },
  userName: {
    fontSize: tokens.typography.sizes.xl,
    fontWeight: '600',
    color: tokens.colors.textPrimary,
    marginTop: tokens.spacing.md,
  },
  userEmail: {
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.xs,
  },
  section: {
    backgroundColor: tokens.colors.background,
    marginTop: tokens.spacing.md,
  },
  sectionTitle: {
    fontSize: tokens.typography.sizes.sm,
    fontWeight: '600',
    color: tokens.colors.textSecondary,
    paddingHorizontal: tokens.spacing.md,
    paddingTop: tokens.spacing.md,
    paddingBottom: tokens.spacing.sm,
  },
  divider: {
    marginVertical: 0,
  },
  signOutContainer: {
    padding: tokens.spacing.xl,
  },
  signOutButton: {
    borderColor: tokens.colors.error,
  },
});
