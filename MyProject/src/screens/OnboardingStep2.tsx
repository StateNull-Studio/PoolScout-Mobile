import { useContext } from "react";
import { View, Text, Pressable, StyleSheet, Image, ScrollView, StatusBar, Platform, KeyboardAvoidingView } from "react-native";
import { NavigationContext } from "../navigation/NavigationContext";

export default function OnboardingStep2() {
  const { navigate } = useContext(NavigationContext);

  const handleNext = () => {
    navigate('OnboardingStep3');
  };

  const handleBack = () => {
    navigate('OnboardingStep1');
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

          <Text style={styles.title}>Choose picture</Text>
          
          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            <Text style={styles.stepText}>Step 2/3</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '66%' }]} />
            </View>
          </View>

          <Text style={styles.heading}>Choose a profile picture.</Text>

          {/* Profile picture placeholder */}
          <View style={styles.profilePictureContainer}>
            <View style={styles.profilePicture}>
              <Text style={styles.profileIcon}>👤</Text>
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actionButtonsContainer}>
            <Pressable style={styles.actionBtn}>
              <Text style={styles.actionIcon}>📷</Text>
              <Text style={styles.actionText}>Take picture</Text>
            </Pressable>

            <Pressable style={styles.actionBtn}>
              <Text style={styles.actionIcon}>📤</Text>
              <Text style={styles.actionText}>Upload Media</Text>
            </Pressable>
          </View>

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
    marginBottom: 30,
    textAlign: 'center',
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profilePicture: {
    width: 150,
    height: 150,
    borderRadius: 10,
    backgroundColor: '#d1d1d1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: {
    fontSize: 80,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    width: '100%',
    justifyContent: 'space-between',
  },
  actionBtn: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  actionText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nextBtn: {
    backgroundColor: '#fff',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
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
