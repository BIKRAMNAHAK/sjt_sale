import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors, Radius, Shadow, Spacing, masterMenus, reportMenus} from '../Services/helper';

const screenConfig = {
  master: {
    title: 'Master',
    subtitle: 'Create and manage your business master data',
    icon: 'database-cog',
    color: Colors.primary,
    items: masterMenus,
  },
  report: {
    title: 'Reports',
    subtitle: 'Track payment, sales and ledger details',
    icon: 'chart-box',
    color: Colors.info,
    items: reportMenus,
  },
};

const MenuListScreen = ({navigation, route}) => {
  const type = route?.params?.type || 'master';
  const config = screenConfig[type];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={[styles.hero, {backgroundColor: config.color}]}>
          <Icon name={config.icon} size={42} color={Colors.white} />
          <View style={styles.heroText}>
            <Text style={styles.title}>{config.title}</Text>
            <Text style={styles.subtitle}>{config.subtitle}</Text>
          </View>
        </View>

        {config.items.map(item => (
          <TouchableOpacity
            key={item.title}
            activeOpacity={0.86}
            style={styles.listCard}
            onPress={() =>
              navigation.navigate('FeatureDetail', {
                title: item.title,
                icon: item.icon,
                color: item.color,
              })
            }>
            <View style={[styles.iconBox, {backgroundColor: item.bg}]}>
              <Icon name={item.icon} size={28} color={item.color} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSub}>Open {item.title.toLowerCase()}</Text>
            </View>
            <Icon name="chevron-right" size={26} color={Colors.muted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MenuListScreen;

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.background},
  container: {padding: Spacing.lg, paddingBottom: 110},
  hero: {flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.lg, marginBottom: Spacing.lg, borderRadius: Radius.lg, ...Shadow.card},
  heroText: {flex: 1},
  title: {color: Colors.white, fontSize: 24, fontWeight: '900'},
  subtitle: {marginTop: 5, color: '#EEF4FF', lineHeight: 20},
  listCard: {flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, marginBottom: Spacing.md, borderRadius: Radius.lg, backgroundColor: Colors.white, ...Shadow.soft},
  iconBox: {width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 18},
  itemText: {flex: 1},
  itemTitle: {color: Colors.text, fontSize: 16, fontWeight: '900'},
  itemSub: {marginTop: 3, color: Colors.muted, fontSize: 13},
});
