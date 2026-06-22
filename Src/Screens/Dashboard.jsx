import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors, Radius, Shadow, Spacing} from '../Services/helper';

const quickActions = [
  {
    title: 'Sale Entry',
    icon: 'cart-plus',
    color: '#F97316',
    bg: '#FFF1E8',
    route: 'SaleEntry',
  },
  {
    title: 'Payment Receive',
    icon: 'cash-check',
    color: '#10B981',
    bg: '#EAFBF4',
    route: 'PaymentReceive',
  },
];

const stats = [
  {label: 'Today Sale', value: 'Rs. 48.2K', icon: 'chart-line', color: '#F97316'},
  {label: 'Payment', value: 'Rs. 31.7K', icon: 'cash-multiple', color: '#10B981'},
  {label: 'Pending', value: 'Rs. 12.4K', icon: 'timer-sand', color: '#EF4444'},
];

const Dashboard = ({navigation}) => {
  const [attendanceVisible, setAttendanceVisible] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const currentTime = useMemo(
    () =>
      new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    [],
  );

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 620,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, pulseAnim, slideAnim]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topHero}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hello, Admin</Text>
              <Text style={styles.headerText}>Start your day with attendance</Text>
            </View>
            <View style={styles.headerIcon}>
              <Icon name="bell-ring-outline" size={24} color={Colors.primary} />
            </View>
          </View>

          <View style={styles.attendancePanel}>
            <View style={styles.attendanceTextWrap}>
              <View style={styles.kickerRow}>
                <Icon name="shield-check" size={17} color="#DDE7FF" />
                <Text style={styles.sectionKicker}>Attendance System</Text>
              </View>
              <Text style={styles.attendanceTitle}>Face verified check-in</Text>
              <Text style={styles.attendanceSub}>
                Face, GPS aur in/out time capture hoga.
              </Text>
            </View>
            <Animated.View style={{transform: [{scale: pulseAnim}]}}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.fingerButton}
                onPress={() => setAttendanceVisible(true)}>
                <Icon name="fingerprint" size={48} color={Colors.white} />
              </TouchableOpacity>
            </Animated.View>
          </View>

          <View style={styles.attendanceMeta}>
            <View style={styles.metaItem}>
              <Icon name="clock-outline" size={18} color="#DDE7FF" />
              <Text style={styles.metaText}>{currentTime}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="map-marker-radius-outline" size={18} color="#DDE7FF" />
              <Text style={styles.metaText}>GPS Ready</Text>
            </View>
          </View>
        </View>

        <Animated.View
          style={[
            styles.summaryGrid,
            {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
          ]}>
          <View style={styles.collectionCard}>
            <View>
              <Text style={styles.metricLabel}>Today's Collection</Text>
              <Text style={styles.metricValue}>Rs. 31,700</Text>
            </View>
            <View style={styles.metricIcon}>
              <Icon name="finance" size={32} color={Colors.white} />
            </View>
          </View>
          <View style={styles.statStack}>
            {stats.slice(0, 2).map(item => (
              <View key={item.label} style={styles.miniStatCard}>
                <View style={[styles.miniStatIcon, {backgroundColor: `${item.color}18`}]}>
                  <Icon name={item.icon} size={18} color={item.color} />
                </View>
                <View style={styles.miniStatText}>
                  <Text style={styles.miniStatValue}>{item.value}</Text>
                  <Text style={styles.miniStatLabel}>{item.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          {/* <Text style={styles.sectionLink}>Master & Reports bottom tabs me hain</Text> */}
        </View>

        <View style={styles.actionRow}>
          {quickActions.map(item => (
            <TouchableOpacity
              key={item.title}
              activeOpacity={0.86}
              style={styles.actionCard}
              onPress={() => navigation.navigate(item.route)}>
              <View style={[styles.actionIcon, {backgroundColor: item.bg}]}>
                <Icon name={item.icon} size={32} color={item.color} />
              </View>
              <Text style={styles.actionTitle}>{item.title}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.cardFooterText}>Open</Text>
                <Icon name="arrow-right-circle" size={24} color={item.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.activityCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.activityTitle}>Recent Activity</Text>
            <Icon name="dots-horizontal-circle" size={24} color={Colors.muted} />
          </View>
          {[
            ['sale-check', 'Sale entry created', 'Rs. 18,500'],
            ['cash-check', 'Payment received', 'Rs. 9,200'],
          ].map(([activityIcon, label, amount]) => (
            <View key={label} style={styles.activityRow}>
              <View style={styles.activityIcon}>
                <Icon name={activityIcon} size={22} color={Colors.primary} />
              </View>
              <Text style={styles.activityText}>{label}</Text>
              <Text style={styles.activityAmount}>{amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={attendanceVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAttendanceVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Attendance</Text>
              <TouchableOpacity onPress={() => setAttendanceVisible(false)}>
                <Icon name="close-circle" size={28} color={Colors.danger} />
              </TouchableOpacity>
            </View>

            <View style={styles.faceCircle}>
              <Icon name="face-recognition" size={62} color={Colors.primary} />
            </View>

            <View style={styles.captureStrip}>
              <View style={styles.captureStep}>
                <Icon name="face-recognition" size={22} color={Colors.primary} />
                <Text style={styles.captureText}>Face</Text>
              </View>
              <View style={styles.captureLine} />
              <View style={styles.captureStep}>
                <Icon name="map-marker-check" size={22} color={Colors.secondary} />
                <Text style={styles.captureText}>Location</Text>
              </View>
              <View style={styles.captureLine} />
              <View style={styles.captureStep}>
                <Icon name="clock-check" size={22} color={Colors.success} />
                <Text style={styles.captureText}>Time</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Icon name="map-marker-radius" size={24} color={Colors.secondary} />
              <View>
                <Text style={styles.infoLabel}>Location</Text>
                <Text style={styles.infoValue}>Current GPS location</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Icon name="clock-check-outline" size={24} color={Colors.success} />
              <View>
                <Text style={styles.infoLabel}>In Time / Out Time</Text>
                <Text style={styles.infoValue}>{currentTime}</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.submitButton}
              onPress={() => setAttendanceVisible(false)}>
              <Text style={styles.submitText}>Submit Attendance</Text>
              <Icon name="check-circle" size={22} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.background},
  container: {padding: Spacing.lg, paddingBottom: 110},
  topHero: {padding: Spacing.md, borderRadius: Radius.lg, backgroundColor: Colors.primary, ...Shadow.card},
  header: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  greeting: {color: Colors.white, fontSize: 23, fontWeight: '900'},
  headerText: {marginTop: 4, color: '#DDE7FF', fontSize: 14},
  headerIcon: {width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: Colors.white, ...Shadow.soft},
  attendancePanel: {marginTop: Spacing.md, padding: Spacing.sm, borderRadius: Radius.lg, backgroundColor: 'rgba(255,255,255,0.14)', flexDirection: 'row', alignItems: 'center', gap: Spacing.md},
  attendanceTextWrap: {flex: 1},
  kickerRow: {flexDirection: 'row', alignItems: 'center', gap: 6},
  sectionKicker: {color: '#DDE7FF', fontSize: 13, fontWeight: '700'},
  attendanceTitle: {marginTop: 6, color: Colors.white, fontSize: 18, fontWeight: '900'},
  attendanceSub: {marginTop: 5, color: '#EAF0FF', fontSize: 13, lineHeight: 18},
  fingerButton: {width: 72, height: 72, alignItems: 'center', justifyContent: 'center', borderRadius: 36, backgroundColor: Colors.secondary, borderWidth: 5, borderColor: 'rgba(255,255,255,0.22)'},
  attendanceMeta: {marginTop: Spacing.sm, flexDirection: 'row', gap: Spacing.sm},
  metaItem: {flex: 1, minHeight: 42, paddingHorizontal: Spacing.sm, borderRadius: Radius.md, backgroundColor: 'rgba(255,255,255,0.12)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6},
  metaText: {color: Colors.white, fontSize: 13, fontWeight: '800'},
  summaryGrid: {marginTop: Spacing.md, flexDirection: 'row', gap: Spacing.sm},
  collectionCard: {flex: 1.2, minHeight: 112, padding: Spacing.md, borderRadius: Radius.lg, backgroundColor: '#111827', justifyContent: 'space-between', ...Shadow.soft},
  statStack: {flex: 1, gap: Spacing.sm},
  metricLabel: {color: '#D1D5DB', fontSize: 13, fontWeight: '800'},
  metricValue: {marginTop: 5, color: Colors.white, fontSize: 22, fontWeight: '900'},
  metricIcon: {width: 42, height: 42, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-end', borderRadius: 16, backgroundColor: Colors.success},
  miniStatCard: {flex: 1, minHeight: 52, padding: Spacing.sm, borderRadius: Radius.md, backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', gap: 8, ...Shadow.soft},
  miniStatIcon: {width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 12},
  miniStatText: {flex: 1},
  miniStatValue: {color: Colors.text, fontSize: 13, fontWeight: '900'},
  miniStatLabel: {marginTop: 2, color: Colors.muted, fontSize: 10, fontWeight: '700'},
  sectionTitle: {color: Colors.text, fontSize: 20, fontWeight: '900'},
  sectionHeader: {marginTop: Spacing.lg, marginBottom: Spacing.md, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: Spacing.md},
  sectionLink: {flex: 1, color: Colors.muted, fontSize: 12, fontWeight: '700', textAlign: 'right'},
  actionRow: {flexDirection: 'row', gap: Spacing.md},
  actionCard: {flex: 1, minHeight: 148, padding: Spacing.md, borderRadius: Radius.lg, backgroundColor: Colors.white, justifyContent: 'space-between', ...Shadow.soft},
  actionIcon: {width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center'},
  actionTitle: {color: Colors.text, fontSize: 16, fontWeight: '800'},
  cardFooter: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  cardFooterText: {color: Colors.muted, fontSize: 13, fontWeight: '800'},
  activityCard: {marginTop: Spacing.lg, padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white, ...Shadow.soft},
  previewHeader: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  activityTitle: {color: Colors.text, fontSize: 18, fontWeight: '900'},
  activityRow: {marginTop: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.md},
  activityIcon: {width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#E7F0FF'},
  activityText: {flex: 1, color: Colors.text, fontSize: 14, fontWeight: '800'},
  activityAmount: {color: Colors.success, fontSize: 14, fontWeight: '900'},
  modalBackdrop: {flex: 1, justifyContent: 'center', padding: Spacing.lg, backgroundColor: 'rgba(15, 23, 42, 0.62)'},
  modalCard: {padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white},
  modalHeader: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  modalTitle: {color: Colors.text, fontSize: 22, fontWeight: '900'},
  faceCircle: {width: 116, height: 116, marginVertical: Spacing.lg, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderRadius: 58, backgroundColor: Colors.softBackground, borderWidth: 1, borderColor: Colors.border},
  captureStrip: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg},
  captureStep: {alignItems: 'center', gap: 4},
  captureText: {color: Colors.text, fontSize: 12, fontWeight: '800'},
  captureLine: {width: 40, height: 2, marginHorizontal: 8, borderRadius: 1, backgroundColor: Colors.border},
  infoRow: {flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, marginBottom: Spacing.sm, borderRadius: Radius.md, backgroundColor: Colors.softBackground},
  infoLabel: {color: Colors.muted, fontSize: 12, fontWeight: '700'},
  infoValue: {marginTop: 3, color: Colors.text, fontSize: 15, fontWeight: '800'},
  submitButton: {height: 52, marginTop: Spacing.md, borderRadius: Radius.md, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10},
  submitText: {color: Colors.white, fontSize: 16, fontWeight: '900'},
});
