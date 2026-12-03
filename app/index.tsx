import { Redirect } from "expo-router";
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const [shouldRedirect, setShouldRedirect] = React.useState(false);
  const scaleValue = useRef(new Animated.Value(0)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;
  const circleScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate the outer circle first
    Animated.timing(circleScale, {
      toValue: 1,
      duration: 1000,
      easing: Easing.elastic(1.2),
      useNativeDriver: true,
    }).start(() => {
      // Then animate the star
      Animated.parallel([
        Animated.timing(scaleValue, {
          toValue: 1,
          duration: 800,
          easing: Easing.elastic(1.3),
          useNativeDriver: true,
        }),
        Animated.timing(rotateValue, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Finally fade in the text
        Animated.timing(opacityValue, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start();
      });
    });

    // Set redirect timer
    const timer = setTimeout(() => {
      setShouldRedirect(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  // Calculate rotation
  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Calculate scale
  const scale = scaleValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 1.2, 1],
  });

  const outerCircleScale = circleScale.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1.5],
  });

  if (shouldRedirect) {
    return <Redirect href="/(tabs)/home" />;
  }

  return (
    <View style={styles.container}>
      {/* Background with subtle Islamic pattern */}
      <View style={styles.backgroundPattern} />
      
      {/* Outer animated circle */}
      <Animated.View 
        style={[
          styles.outerCircle,
          {
            transform: [{ scale: outerCircleScale }],
          }
        ]}
      />
      
      {/* Middle circle */}
      <View style={styles.middleCircle} />
      
      {/* Inner animated star */}
      <Animated.View 
        style={[
          styles.starContainer, 
          {
            transform: [{ scale }, { rotate }],
          }
        ]}
      >
        <View style={styles.star}>
          {/* Create an 8-pointed star using overlapping squares */}
          <View style={styles.square1} />
          <View style={styles.square2} />
        </View>
      </Animated.View>
      
      {/* Welcome text with fade-in animation */}
      <Animated.View 
        style={[
          styles.textContainer,
          {
            opacity: opacityValue,
          }
        ]}
      >
        <Text style={styles.welcomeText}>Pray Better</Text>
        <Text style={styles.subtitleText}>Your Islamic Prayer Companion</Text>
      </Animated.View>
      
      {/* Decorative elements */}
      <Animated.View 
        style={[
          styles.decorativeLine,
          {
            opacity: opacityValue,
          }
        ]}
      />
      
      {/* Footer text */}
      <Animated.View 
        style={[
          styles.footerContainer,
          {
            opacity: opacityValue,
          }
        ]}
      >
        <Text style={styles.footerText}>Assalamu Alaikum</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4', // Light emerald background
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundPattern: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F0FDF4',
  },
  outerCircle: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'rgba(5, 150, 105, 0.1)',
  },
  middleCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: 'rgba(5, 150, 105, 0.2)',
  },
  starContainer: {
    position: 'absolute',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  star: {
    width: 80,
    height: 80,
    position: 'relative',
  },
  square1: {
    width: 80,
    height: 80,
    backgroundColor: '#059669',
    transform: [{ rotate: '45deg' }],
  },
  square2: {
    width: 80,
    height: 80,
    backgroundColor: '#059669',
    position: 'absolute',
    transform: [{ rotate: '0deg' }],
  },
  textContainer: {
    position: 'absolute',
    top: '65%',
    alignItems: 'center',
    width: '100%',
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(5, 150, 105, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitleText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 24,
  },
  decorativeLine: {
    position: 'absolute',
    top: '75%',
    height: 2,
    width: 100,
    backgroundColor: '#059669',
    borderRadius: 1,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 60,
  },
  footerText: {
    fontSize: 18,
    color: '#059669',
    fontWeight: '500',
    fontStyle: 'italic',
  },
});