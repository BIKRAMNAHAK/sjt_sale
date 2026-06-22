import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors, Radius, Shadow, Spacing} from '../Services/helper';

const LoginScreen = ({navigation}) => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(28)).current;
  const logoScale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {toValue: 1, friction: 5, tension: 70, useNativeDriver: true}),
      Animated.timing(fadeAnim, {toValue: 1, duration: 650, useNativeDriver: true}),
      Animated.timing(slideAnim, {toValue: 0, duration: 650, useNativeDriver: true}),
    ]).start();
  }, [fadeAnim, logoScale, slideAnim]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topShape} />
      <View style={styles.sideShape} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled">
          <Animated.View style={[styles.brandArea, {opacity: fadeAnim, transform: [{translateY: slideAnim}]}]}>
            <Animated.View style={[styles.brandCircle, {transform: [{scale: logoScale}]}]}>
              <Icon name="truck-fast" size={52} color={Colors.white} />
            </Animated.View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to manage sales, payments and attendance</Text>
          </Animated.View>

          <Animated.View style={[styles.formCard, {opacity: fadeAnim, transform: [{translateY: slideAnim}]}]}>
            <View style={styles.formHeader}>
              <View>
                <Text style={styles.formTitle}>SJT Sale</Text>
                <Text style={styles.formSub}>Secure login</Text>
              </View>
              <View style={styles.secureIcon}>
                <Icon name="shield-check" size={24} color={Colors.success} />
              </View>
            </View>
            <Text style={styles.label}>Mobile number</Text>
            <View style={styles.inputWrap}>
              <Icon name="cellphone" size={22} color={Colors.primary} />
              <TextInput
                value={mobile}
                onChangeText={setMobile}
                placeholder="Enter mobile number"
                placeholderTextColor={Colors.muted}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrap}>
              <Icon name="lock-outline" size={22} color={Colors.secondary} />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
                placeholderTextColor={Colors.muted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.loginButton}
              onPress={() => navigation.replace('MainTabs')}>
              <Text style={styles.loginText}>Login</Text>
              <Icon name="arrow-right" size={22} color={Colors.white} />
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.background, overflow: 'hidden'},
  topShape: {position: 'absolute', top: -95, left: -35, right: -35, height: 270, borderBottomLeftRadius: 70, borderBottomRightRadius: 70, backgroundColor: Colors.primary},
  sideShape: {position: 'absolute', right: -75, bottom: 90, width: 170, height: 170, borderRadius: 85, backgroundColor: '#FCE7F3'},
  flex: {flex: 1},
  container: {flexGrow: 1, justifyContent: 'center', padding: Spacing.lg},
  brandArea: {alignItems: 'center'},
  brandCircle: {width: 112, height: 112, borderRadius: 34, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: Colors.warning, borderWidth: 8, borderColor: 'rgba(255,255,255,0.28)', ...Shadow.card},
  title: {marginTop: Spacing.lg, color: Colors.text, fontSize: 32, fontWeight: '900', textAlign: 'center'},
  subtitle: {marginTop: 8, color: Colors.muted, fontSize: 15, lineHeight: 22, textAlign: 'center'},
  formCard: {marginTop: Spacing.xl, padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white, ...Shadow.card},
  formHeader: {marginBottom: Spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  formTitle: {color: Colors.text, fontSize: 22, fontWeight: '900'},
  formSub: {marginTop: 3, color: Colors.muted, fontSize: 13, fontWeight: '700'},
  secureIcon: {width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: '#EAFBF4'},
  label: {marginBottom: 8, color: Colors.text, fontSize: 14, fontWeight: '700'},
  inputWrap: {height: 54, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.md, paddingHorizontal: Spacing.md, borderRadius: Radius.md, backgroundColor: Colors.softBackground, borderWidth: 1, borderColor: Colors.border},
  input: {flex: 1, color: Colors.text, fontSize: 15},
  loginButton: {height: 54, marginTop: Spacing.sm, borderRadius: Radius.md, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10},
  loginText: {color: Colors.white, fontSize: 17, fontWeight: '800'},
});
