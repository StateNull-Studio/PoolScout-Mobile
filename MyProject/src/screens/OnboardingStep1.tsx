import { useContext, useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Image, ScrollView, Keyboard, StatusBar, Platform, KeyboardAvoidingView } from "react-native";
import { NavigationContext } from "../navigation/NavigationContext";
import { InputField } from "../components/InputField";

export default function OnboardingStep1() {
  const { navigate } = useContext(NavigationContext);
  const [username, setUsername] = useState("");

  // Dismiss keyboard when screen mounts to clear any autofill session from previous screen
  useEffect(() => {
    Keyboard.dismiss();
    // Small delay to ensure keyboard session is cleared
    const timer = setTimeout(() => {
      Keyboard.dismiss();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  function handleNext() {
    if (!username.trim()) return;
    navigate("OnboardingStep2");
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
        {/* Decorative elements */}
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
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            keyboardDismissMode="on-drag"
          >
        <Text style={styles.title}>Choose username</Text>
        
        {/* Progress indicator */}
        <View style={styles.progressContainer}>
          <Text style={styles.stepText}>Step 1/3</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '33%' }]} />
          </View>
        </View>

        {/* Welcome message */}
        <Text style={styles.welcomeText}>
          Welcome to PoolScout. Find, challenge, and track. Your billiards game, simplified.
        </Text>

        <Text style={styles.heading}>What should we call you?</Text>

        <InputField
          label="Username"
          value={username}
          onChangeText={setUsername}
          placeholder="username"
          autoCapitalize="words"
        />

        <Pressable style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextTxt}>Next</Text>
        </Pressable>

            <Text style={styles.hintText}>You can change this later in the settings menu.</Text>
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
  scrollContent: {
    paddingBottom: 40,
    alignItems: 'center',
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 30,
    width: '100%',
    alignItems: 'center',
  },
  stepText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  progressBar: {
    height: 10,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#E8B54C',
    borderRadius: 5,
  },
  welcomeText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  nextBtn: {
    backgroundColor: '#fff',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    minHeight: 55,
  },
  nextTxt: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
  },
  hintText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
