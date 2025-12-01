import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import { login } from '../services/authService';
import { InputField } from '../components/InputField';
import { useNavigation } from '../navigation/useNavigation';

export function LoginScreen() {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate() {
    const nextErrors: typeof errors = {};

    if (!email.trim()) nextErrors.email = 'Email je obavezan.';
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email.trim()))
      nextErrors.email = 'Unesite ispravan email.';

    if (!password) nextErrors.password = 'Lozinka je obavezna.';
    else if (password.length < 8) nextErrors.password = 'Najmanje 8 karaktera.';

    setErrors(nextErrors);
    return nextErrors;
  }

  async function handleSubmit() {
    const nextErrors = validate();
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);
    setServerError('');

    try {
      await login(email.trim(), password);
      navigate('Home');
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Greška na serveru.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.gradientOverlay} />

      {/* Balls Image */}
      <Image
        source={require('../assets/poolballs.png')}
        style={styles.balls}
        resizeMode="contain"
      />
      <Image
        source={require('../assets/sticks.png')}
        style={styles.sticks}
        resizeMode="contain"
      />
      <Image
        source={require('../assets/sticks.png')}
        style={styles.sticks2}
        resizeMode="contain"
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

          <View style={styles.logo}/>
          <Text style={styles.title}>PoolScout</Text>

          <InputField
            label="E-mail"
            value={email}
            onChangeText={v => { setEmail(v); setErrors(p => ({ ...p, email: undefined })); }}
            placeholder="someone@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <InputField
            label="Password"
            value={password}
            onChangeText={v => { setPassword(v); setErrors(p => ({ ...p, password: undefined })); }}
            placeholder="••••••••"
            secureTextEntry
            error={errors.password}
          />

          {serverError && <Text style={styles.errorText}>{serverError}</Text>}

          <Text style={styles.forgot}>Forgot Password?</Text>

          <Pressable style={styles.primaryButton} onPress={handleSubmit}>
            {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>LOGIN</Text>}
          </Pressable>

          {/* Social buttons placeholders */}
          <Pressable style={styles.googleBtn}><Text>Sign in with Google</Text></Pressable>
          <Pressable style={styles.fbBtn}><Text>Sign in with Facebook</Text></Pressable>

          <Text style={styles.registerText}>
            Don’t have an account? <Text style={styles.registerLink} onPress={() => navigate('Register')}>Register</Text>
          </Text>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#57865A'
  },

  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15,43,17,0.80)',
    opacity: 1,
  },

  vignetteOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 200,
    backgroundColor: 'rgba(0,0,0,0.25)',
    margin: 40,
  },

  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },

  balls: {
    position: 'absolute',
    top: -40,
    left: -70,
    width: 180,
    height: 180,
    transform: [{ rotate: '260deg' }]
    
  },
  sticks: {
    position: 'absolute',
    bottom: -310,
    right: -160,
    width: 420,
    height: 420,
    transform: [{ rotate: '30deg' }]
  },
  sticks2: {
    position: 'absolute',
    bottom: -260,
    right: -280,
    width: 420,
    height: 420,
    transform: [{ rotate: '185deg' }]
  },

  container: { flex: 1, paddingHorizontal: 32, paddingTop: Platform.OS === 'ios' ? 120 : 100 },
  scrollContent: { paddingBottom: 40 },

  logo: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: '#D9D9D9',
    alignSelf: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    alignSelf: 'center',
    marginBottom: 28,
  },

  forgot: { color: '#fff', marginTop: 6, marginBottom: 15, alignSelf: 'flex-start' },

  primaryButton: {
    backgroundColor: '#D9A441',
    height: 52,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 15,
  },
  primaryButtonText: { color: '#000', fontSize: 16, fontWeight: '700' },

  googleBtn: {
    backgroundColor: '#fff',
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  fbBtn: {
    backgroundColor: '#3B5998',
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  registerText: { textAlign: 'center', color: '#fff' },
  registerLink: { textDecorationLine: 'underline', fontWeight: '700' },
  errorText: {
    color: '#ff6b6b',
    marginTop: 8,
    marginBottom: 6,
    alignSelf: 'flex-start',
    fontWeight: '600',
  },
});