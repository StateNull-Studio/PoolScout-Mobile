import { useContext } from "react";
import { View, Text, Pressable, StyleSheet, Image, ScrollView, StatusBar, Platform, KeyboardAvoidingView } from "react-native";
import { NavigationContext } from "../navigation/NavigationContext";

export default function OnboardingStep3() {
  const { navigate } = useContext(NavigationContext);

  const handleYes = () => {
    // Navigate to tutorial or home
    navigate('Home');
  };

  const handleNo = () => {
    // Navigate to home
    navigate('Home');
  };

  const handleBack = () => {
    navigate('OnboardingStep2');
  };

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
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Back button */}
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          <Text style={styles.title}>Tutorial question</Text>
          
          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            <Text style={styles.stepText}>Step 3/3</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '100%' }]} />
            </View>
          </View>

          <Text style={styles.heading}>Would you like to take a tutorial tour?</Text>

          {/* Action buttons */}
          <View style={styles.buttonsContainer}>
            <Pressable style={styles.yesBtn} onPress={handleYes}>
              <Text style={styles.yesIcon}>✓</Text>
              <Text style={styles.yesText}>Yes</Text>
            </Pressable>

            <Pressable style={styles.noBtn} onPress={handleNo}>
              <Text style={styles.noIcon}>✗</Text>
              <Text style={styles.noText}>No</Text>
            </Pressable>
          </View>

            <Text style={styles.hintText}>The tutorial can be accessed through the settings menu anytime.</Text>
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
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    padding: 8,
  },
  backArrow: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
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
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
    width: '100%',
  },
  yesBtn: {
    backgroundColor: '#F8F8F8',
    width: 140,
    height: 50,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  yesIcon: {
    fontSize: 20,
    color: '#27942E',
    marginRight: 5,
    fontWeight: 'bold',
  },
  yesText: {
    color: '#27942E',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
  },
  noBtn: {
    backgroundColor: '#F8F8F8',
    width: 140,
    height: 50,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },
  noIcon: {
    fontSize: 20,
    color: '#D43327',
    marginRight: 5,
    fontWeight: 'bold',
  },
  noText: {
    color: '#D43327',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
  },
  hintText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
