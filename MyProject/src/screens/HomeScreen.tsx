import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { clearToken } from '../services/authService';
import { useNavigation } from '../navigation/useNavigation';

export function HomeScreen() {
  const { navigate } = useNavigation();

  async function handleLogout() {
    await clearToken();
    navigate('Login');
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>PoolScout Home</Text>
        <Text style={styles.subtitle}>
          Ovo je privremeni ekran. Uskoro dolaze stvarne funkcionalnosti.
        </Text>
      </View>

      <ScrollView style={styles.navContainer} contentContainerStyle={styles.navContent}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navText}>Home</Text>
        </Pressable>
        <Pressable onPress={handleLogout} style={styles.navItem}>
          <Text style={styles.navText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6EEF5',
  },
  content: {
    padding: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
  },
  navContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navContent: {
    padding: 16,
    paddingTop: 24,
  },
  navItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  navText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
});

