import { useState, useEffect } from 'react';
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
  Keyboard,
  StatusBar,
} from 'react-native';
import { register } from '../services/authService';
import { InputField } from '../components/InputField';
import { useNavigation } from '../navigation/useNavigation';

export function RegisterScreen() {
  const { navigate } = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (Platform.OS === 'ios') {
      StatusBar.setBarStyle('light-content', true);
    }
    return () => {
      if (Platform.OS === 'ios') {
        StatusBar.setBarStyle('default', true);
      }
    };
  }, []);

  const validate = () => {
    const e: typeof errors = {};

    if (!email.trim()) e.email = 'Required';
    if (!password) e.password = 'Required';
    if (password.length < 8) e.password = 'Minimum 8 characters.';
    if (confirmPassword !== password) e.confirmPassword = 'Passwords do not match.';

    setErrors(e);
    return e;
  };

  async function handleSubmit() {
    const e = validate();
    if (Object.values(e).some(Boolean)) return;

    // Dismiss keyboard before navigation to clear any autofill session
    Keyboard.dismiss();
    
    setIsSubmitting(true);
    try {
      await register(email.trim(), password, confirmPassword);
      // Small delay to ensure keyboard is fully dismissed
      setTimeout(() => {
        navigate('OnboardingStep1');
      }, 100);
    } catch (err) {
      setServerError("Error, try again");
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <StatusBar 
        barStyle="light-content" 
        translucent 
        backgroundColor="transparent" 
      />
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
            
            {/* Logo */}
            <View style={styles.avatarPlaceholder}/>
            <Text style={styles.logoText}>PoolScout</Text>

          <InputField
            label="E-mail"
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="someone@example.com"
            onChangeText={(v)=>{setEmail(v); setErrors({...errors,email:undefined});}}
            error={errors.email}
          />

          <InputField
            label="Password"
            value={password}
            secureTextEntry
            showPasswordToggle
            placeholder="********"
            onChangeText={(v)=>{setPassword(v);setErrors({...errors,password:undefined});}}
            error={errors.password}
          />

          <InputField
            label="Confirm Password"
            value={confirmPassword}
            secureTextEntry
            showPasswordToggle
            placeholder="********"
            onChangeText={(v)=>{setConfirmPassword(v);setErrors({...errors,confirmPassword:undefined});}}
            error={errors.confirmPassword}
          />

          {serverError.length>0 && <Text style={styles.error}>{serverError}</Text>}

          {/* Register Button */}
          <Pressable style={styles.registerBtn} onPress={handleSubmit}>
            {isSubmitting ? <ActivityIndicator color="#fff"/> : <Text style={styles.registerText}>REGISTER</Text>}
          </Pressable>

          {/* Google / Facebook */}
          <Pressable style={styles.oauthGoogle}>
            <Text style={styles.googleText}>G</Text>
            <Text style={styles.oauthText}>Sign in with Google</Text>
          </Pressable>
          <Pressable style={styles.oauthFB}>
            <Text style={styles.fbText}>f</Text>
            <Text style={styles.oauthTextFB}>Sign in with Facebook</Text>
          </Pressable>

            <Text style={styles.bottomText}>
              Have an account? <Text style={styles.loginLink} onPress={()=>navigate('Login')}>Login</Text>
            </Text>

          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#57865A',
    ...(Platform.OS === 'ios' && { paddingTop: 0 }),
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  container: { 
    flex: 1, 
    paddingHorizontal: 32, 
    paddingTop: Platform.OS === 'ios' ? 120 : 100 
  },
  scrollContent: { paddingBottom: 40, alignItems: 'center' },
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

  avatarPlaceholder:{width:110,height:110,borderRadius:8,backgroundColor:'#d1d1d1',marginBottom:10},
  logoText:{color:'#fff',fontSize:20,fontWeight:'700',marginBottom:30},

  registerBtn:{backgroundColor:'#E8B54C',width:'100%',height:50,borderRadius:10,alignItems:'center',justifyContent:'center',marginTop:15},
  registerText:{fontWeight:'700',color:'#000',fontSize:15},

  oauthGoogle:{backgroundColor:'#fff',width:'100%',height:50,borderRadius:10,flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:8},
  oauthFB:{backgroundColor:'#3B5998',width:'100%',height:50,borderRadius:10,flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:10},
  googleText:{fontSize:24,fontWeight:'700',color:'#4285F4',marginRight:8},
  fbText:{fontSize:24,fontWeight:'700',color:'#fff',marginRight:8},
  oauthText:{fontWeight:'600',color:'#000'},
  oauthTextFB:{fontWeight:'600',color:'#fff'},

  bottomText:{color:'#fff',marginTop:10,fontSize:14},
  loginLink:{textDecorationLine:'underline',fontWeight:'700',color:'#fff'},

  error:{color:'#ff6b6b',marginTop:6,fontWeight:'600'},
});