import React, {useState} from 'react';
import {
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

const formConfigs = {
  'Customer Master': {
    mode: 'save',
    fields: [
      {label: 'Customer Name', icon: 'account-outline', placeholder: 'Enter customer name'},
      {label: 'Mobile Number', icon: 'cellphone', placeholder: 'Enter mobile number', keyboardType: 'phone-pad'},
      {label: 'Place', icon: 'map-marker-outline', placeholder: 'Select or enter place'},
      {label: 'Opening Balance', icon: 'wallet-outline', placeholder: 'Enter opening balance', keyboardType: 'numeric'},
      {label: 'Address', icon: 'home-outline', placeholder: 'Enter full address', multiline: true},
    ],
    samples: ['Aarav Traders', 'Patel Steel', 'Jay Ambe Cement'],
  },
  'Item Master': {
    mode: 'save',
    fields: [
      {label: 'Item Name', icon: 'package-variant', placeholder: 'Enter item name'},
      {label: 'Unit', icon: 'scale-balance', placeholder: 'Kg / Bag / Ton'},
      {label: 'Sale Rate', icon: 'currency-inr', placeholder: 'Enter sale rate', keyboardType: 'numeric'},
      {label: 'HSN Code', icon: 'barcode', placeholder: 'Enter HSN code'},
      {label: 'Opening Stock', icon: 'archive-outline', placeholder: 'Enter stock', keyboardType: 'numeric'},
    ],
    samples: ['Cement Bag', 'Steel Rod', 'River Sand'],
  },
  'Unit Master': {
    mode: 'save',
    fields: [
      {label: 'Unit Name', icon: 'ruler', placeholder: 'Enter unit name'},
      {label: 'Short Name', icon: 'format-letter-case', placeholder: 'Bag / Kg / Ton'},
      {label: 'Decimal Point', icon: 'decimal', placeholder: '0 / 2 / 3', keyboardType: 'numeric'},
    ],
    samples: ['Bag', 'Kilogram', 'Ton'],
  },
  'Place Master': {
    mode: 'save',
    fields: [
      {label: 'Place Name', icon: 'map-marker', placeholder: 'Enter place name'},
      {label: 'Taluka', icon: 'map-outline', placeholder: 'Enter taluka'},
      {label: 'District', icon: 'city-variant-outline', placeholder: 'Enter district'},
      {label: 'State', icon: 'map', placeholder: 'Enter state'},
    ],
    samples: ['Surat', 'Rajkot', 'Ahmedabad'],
  },
  'Truck Master': {
    mode: 'save',
    fields: [
      {label: 'Truck Number', icon: 'truck-outline', placeholder: 'GJ 00 AA 0000'},
      {label: 'Driver Name', icon: 'account-hard-hat-outline', placeholder: 'Enter driver name'},
      {label: 'Driver Mobile', icon: 'phone-outline', placeholder: 'Enter driver mobile', keyboardType: 'phone-pad'},
      {label: 'Capacity', icon: 'weight', placeholder: 'Enter capacity'},
      {label: 'Owner Name', icon: 'account-tie-outline', placeholder: 'Enter owner name'},
    ],
    samples: ['GJ 05 AB 4521', 'GJ 18 TT 9102', 'GJ 01 RX 2488'],
  },
  'Sale Entry': {
    mode: 'save',
    fields: [
      {label: 'Customer', icon: 'account-search-outline', placeholder: 'Select customer'},
      {label: 'Item', icon: 'package-variant-closed', placeholder: 'Select item'},
      {label: 'Quantity', icon: 'counter', placeholder: 'Enter quantity', keyboardType: 'numeric'},
      {label: 'Rate', icon: 'currency-inr', placeholder: 'Enter rate', keyboardType: 'numeric'},
      {label: 'Truck Number', icon: 'truck-delivery-outline', placeholder: 'Select truck'},
      {label: 'Remarks', icon: 'note-text-outline', placeholder: 'Enter remarks', multiline: true},
    ],
    samples: ['INV-001', 'INV-002', 'INV-003'],
  },
  'Payment Receive': {
    mode: 'save',
    fields: [
      {label: 'Customer', icon: 'account-cash-outline', placeholder: 'Select customer'},
      {label: 'Amount', icon: 'cash-plus', placeholder: 'Enter received amount', keyboardType: 'numeric'},
      {label: 'Payment Mode', icon: 'credit-card-outline', placeholder: 'Cash / UPI / Bank'},
      {label: 'Reference No.', icon: 'identifier', placeholder: 'Enter reference number'},
      {label: 'Payment Date', icon: 'calendar-month-outline', placeholder: 'DD/MM/YYYY'},
      {label: 'Note', icon: 'note-edit-outline', placeholder: 'Enter payment note', multiline: true},
    ],
    samples: ['Cash - Rs. 12,500', 'UPI - Rs. 8,200', 'Bank - Rs. 42,000'],
  },
  'Payment Report': {
    mode: 'report',
    fields: [
      {label: 'From Date', icon: 'calendar-start', placeholder: 'DD/MM/YYYY'},
      {label: 'To Date', icon: 'calendar-end', placeholder: 'DD/MM/YYYY'},
      {label: 'Customer', icon: 'account-filter-outline', placeholder: 'All customers'},
      {label: 'Payment Mode', icon: 'credit-card-search-outline', placeholder: 'All modes'},
    ],
    samples: ['Today: Rs. 36,700', 'This Week: Rs. 1,82,000', 'Pending: Rs. 52,400'],
  },
  'Sale Report': {
    mode: 'report',
    fields: [
      {label: 'From Date', icon: 'calendar-start', placeholder: 'DD/MM/YYYY'},
      {label: 'To Date', icon: 'calendar-end', placeholder: 'DD/MM/YYYY'},
      {label: 'Customer', icon: 'account-filter-outline', placeholder: 'All customers'},
      {label: 'Item', icon: 'package-search', placeholder: 'All items'},
      {label: 'Truck', icon: 'truck-check-outline', placeholder: 'All trucks'},
    ],
    samples: ['Bills: 24', 'Total Sale: Rs. 4,82,000', 'Qty: 318 Bag'],
  },
  Ledger: {
    mode: 'report',
    fields: [
      {label: 'Ledger Account', icon: 'book-account-outline', placeholder: 'Select account'},
      {label: 'From Date', icon: 'calendar-start', placeholder: 'DD/MM/YYYY'},
      {label: 'To Date', icon: 'calendar-end', placeholder: 'DD/MM/YYYY'},
      {label: 'Balance Type', icon: 'swap-horizontal', placeholder: 'All / Debit / Credit'},
    ],
    samples: ['Opening: Rs. 18,500 Dr', 'Debit: Rs. 72,000', 'Credit: Rs. 54,000'],
  },
};

const FeatureDetailScreen = ({navigation, route}) => {
  const title = route?.params?.title || 'Feature';
  const icon = route?.params?.icon || 'apps';
  const color = route?.params?.color || Colors.primary;
  const config = formConfigs[title] || formConfigs['Sale Entry'];
  const isReport = config.mode === 'report';
  const [showForm, setShowForm] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={[styles.hero, {backgroundColor: color}]}>
          <View style={styles.heroIcon}>
            <Icon name={icon} size={38} color={Colors.white} />
          </View>
          <View style={styles.heroCopy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>
              {isReport ? 'Filter details and generate report' : 'Enter details and save record'}
            </Text>
          </View>
        </View>

        {showForm ? (
          <View style={styles.formCard}>
            <View style={styles.previewHeader}>
              <Text style={styles.cardTitle}>{isReport ? 'Report Filters' : 'Entry Form'}</Text>
              <TouchableOpacity activeOpacity={0.8} onPress={() => setShowForm(false)}>
                <Icon name="close-circle" size={28} color={Colors.danger} />
              </TouchableOpacity>
            </View>
            {config.fields.map(field => (
              <View key={field.label} style={styles.fieldWrap}>
                <Text style={styles.label}>{field.label}</Text>
                <View style={[styles.inputWrap, field.multiline && styles.multiInputWrap]}>
                  <Icon name={field.icon} size={22} color={color} />
                  <TextInput
                    placeholder={field.placeholder}
                    placeholderTextColor={Colors.muted}
                    keyboardType={field.keyboardType || 'default'}
                    multiline={field.multiline}
                    style={[styles.input, field.multiline && styles.multiInput]}
                  />
                </View>
              </View>
            ))}

            <View style={styles.buttonRow}>
              <TouchableOpacity activeOpacity={0.86} style={styles.clearButton}>
                <Icon name="broom" size={20} color={Colors.primary} />
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.86}
                style={[styles.saveButton, {backgroundColor: color}]}
                onPress={() => setShowForm(false)}>
                <Icon name={isReport ? 'file-chart' : 'content-save-check'} size={21} color={Colors.white} />
                <Text style={styles.saveText}>{isReport ? 'Generate' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.addCard}>
            <View style={styles.addCopy}>
              <Text style={styles.cardTitle}>{isReport ? 'View Report' : `${title} View`}</Text>
              <Text style={styles.addSub}>
                {isReport
                  ? 'Report dekhne ke liye filters add karke generate kare.'
                  : 'Existing records yahan dikhenge. Naya record add karne ke liye Add dabaye.'}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.86}
              style={[styles.addButton, {backgroundColor: color}]}
              onPress={() => setShowForm(true)}>
              <Icon name={isReport ? 'filter-plus' : 'plus'} size={22} color={Colors.white} />
              <Text style={styles.addText}>{isReport ? 'Filter' : 'Add'}</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.cardTitle}>{isReport ? 'Report Preview' : 'Recent Records'}</Text>
            <Icon name="dots-horizontal-circle" size={24} color={Colors.muted} />
          </View>
          {config.samples.map((sample, index) => (
            <View key={sample} style={styles.sampleRow}>
              <View style={[styles.sampleBadge, {backgroundColor: index % 2 ? Colors.info : color}]}>
                <Text style={styles.sampleBadgeText}>{index + 1}</Text>
              </View>
              <Text style={styles.sampleText}>{sample}</Text>
              <Icon name="chevron-right" size={22} color={Colors.muted} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FeatureDetailScreen;

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: Colors.background},
  container: {padding: Spacing.lg, paddingBottom: 110},
  hero: {flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.lg, marginBottom: Spacing.lg, borderRadius: Radius.lg, ...Shadow.card},
  heroIcon: {width: 70, height: 70, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.18)'},
  heroCopy: {flex: 1},
  title: {color: Colors.white, fontSize: 23, fontWeight: '900'},
  subtitle: {marginTop: 5, color: '#F8FAFC', lineHeight: 21},
  formCard: {padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white, ...Shadow.soft},
  previewCard: {padding: Spacing.lg, marginTop: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white, ...Shadow.soft},
  previewHeader: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  addCard: {padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, ...Shadow.soft},
  addCopy: {flex: 1},
  addSub: {marginTop: 6, color: Colors.muted, fontSize: 13, lineHeight: 19},
  addButton: {height: 46, paddingHorizontal: Spacing.md, borderRadius: Radius.md, flexDirection: 'row', alignItems: 'center', gap: 6},
  addText: {color: Colors.white, fontSize: 15, fontWeight: '900'},
  cardTitle: {color: Colors.text, fontSize: 18, fontWeight: '900'},
  fieldWrap: {marginTop: Spacing.md},
  label: {marginBottom: 8, color: Colors.text, fontSize: 13, fontWeight: '800'},
  inputWrap: {minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: Spacing.md, borderRadius: Radius.md, backgroundColor: Colors.softBackground, borderWidth: 1, borderColor: Colors.border},
  multiInputWrap: {minHeight: 92, alignItems: 'flex-start', paddingTop: 14},
  input: {flex: 1, color: Colors.text, fontSize: 15},
  multiInput: {minHeight: 68, textAlignVertical: 'top'},
  buttonRow: {flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.lg},
  clearButton: {flex: 1, height: 52, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8},
  saveButton: {flex: 1.3, height: 52, borderRadius: Radius.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8},
  clearText: {color: Colors.primary, fontSize: 15, fontWeight: '900'},
  saveText: {color: Colors.white, fontSize: 16, fontWeight: '900'},
  sampleRow: {marginTop: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, borderRadius: Radius.md, backgroundColor: Colors.softBackground},
  sampleBadge: {width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17},
  sampleBadgeText: {color: Colors.white, fontWeight: '900'},
  sampleText: {flex: 1, color: Colors.text, fontSize: 15, fontWeight: '800'},
});
