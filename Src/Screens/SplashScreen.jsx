import React, {useEffect, useRef} from 'react';
import {Animated, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors, Shadow, Spacing} from '../Services/helper';

const SplashScreen = ({navigation}) => {
  const logoScale = useRef(new Animated.Value(0.78)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {toValue: 1, friction: 5, tension: 75, useNativeDriver: true}),
      Animated.timing(fadeAnim, {toValue: 1, duration: 700, useNativeDriver: true}),
      Animated.timing(slideAnim, {toValue: 0, duration: 650, useNativeDriver: true}),
      Animated.timing(progressAnim, {toValue: 1, duration: 1700, useNativeDriver: false}),
    ]).start();

    const timer = setTimeout(() => navigation.replace('Login'), 2100);
    return () => clearTimeout(timer);
  }, [fadeAnim, logoScale, navigation, progressAnim, slideAnim]);

  const progressWidth = progressAnim.interpolate({inputRange: [0, 1], outputRange: ['12%', '100%']});

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.bgCircleOne} />
      <View style={styles.bgCircleTwo} />
      <Animated.View style={[styles.content, {opacity: fadeAnim, transform: [{translateY: slideAnim}]}]}>
        <Animated.View style={[styles.logoWrap, {transform: [{scale: logoScale}]}]}>
          <View style={styles.logoInner}>
            <Icon name="truck-fast" size={58} color={Colors.white} />
          </View>
          <View style={styles.logoBadge}>
            <Icon name="chart-line" size={22} color={Colors.white} />
          </View>
        </Animated.View>
        <Text style={styles.title}>SJT Sale</Text>
        <Text style={styles.subtitle}>Sale, payment, report and attendance manager</Text>
        <View style={styles.featureRow}>
          <View style={styles.featureChip}><Icon name="cash-check" size={18} color={Colors.success} /><Text style={styles.featureText}>Payment</Text></View>
          <View style={styles.featureChip}><Icon name="fingerprint" size={18} color={Colors.secondary} /><Text style={styles.featureText}>Attendance</Text></View>
          <View style={styles.featureChip}><Icon name="chart-box" size={18} color={Colors.info} /><Text style={styles.featureText}>Reports</Text></View>
        </View>
      </Animated.View>
      <View style={styles.loaderWrap}>
        <View style={styles.loaderTrack}><Animated.View style={[styles.loaderFill, {width: progressWidth}]} /></View>
        <Text style={styles.loadingText}>Preparing workspace...</Text>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  safeArea: {flex: 1, justifyContent: 'center', padding: Spacing.lg, backgroundColor: Colors.primary, overflow: 'hidden'},
  bgCircleOne: {position: 'absolute', top: -70, right: -60, width: 190, height: 190, borderRadius: 95, backgroundColor: 'rgba(255,255,255,0.13)'},
  bgCircleTwo: {position: 'absolute', bottom: 80, left: -75, width: 210, height: 210, borderRadius: 105, backgroundColor: 'rgba(236,72,153,0.24)'},
  content: {alignItems: 'center'},
  logoWrap: {width: 132, height: 132, alignItems: 'center', justifyContent: 'center', borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.18)', ...Shadow.card},
  logoInner: {width: 96, height: 96, alignItems: 'center', justifyContent: 'center', borderRadius: 30, backgroundColor: Colors.warning},
  logoBadge: {position: 'absolute', right: 4, bottom: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: Colors.success, borderWidth: 4, borderColor: Colors.primary},
  title: {marginTop: Spacing.lg, color: Colors.white, fontSize: 38, fontWeight: '900', textAlign: 'center'},
  subtitle: {marginTop: 8, color: '#EAF0FF', fontSize: 15, lineHeight: 22, textAlign: 'center'},
  featureRow: {marginTop: Spacing.xl, flexDirection: 'row', gap: Spacing.sm},
  featureChip: {paddingHorizontal: 10, height: 38, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 5, borderRadius: 19, backgroundColor: Colors.white},
  featureText: {color: Colors.text, fontSize: 11, fontWeight: '900'},
  loaderWrap: {position: 'absolute', left: Spacing.lg, right: Spacing.lg, bottom: Spacing.xl},
  loaderTrack: {height: 8, overflow: 'hidden', borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.26)'},
  loaderFill: {height: 8, borderRadius: 4, backgroundColor: Colors.white},
  loadingText: {marginTop: Spacing.sm, color: '#EAF0FF', fontSize: 13, fontWeight: '800', textAlign: 'center'},
});
