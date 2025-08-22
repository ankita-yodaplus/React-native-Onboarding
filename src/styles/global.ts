import { StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

export const gs = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 16, paddingTop: 8 },
  title: { color: COLORS.text, fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: COLORS.muted, fontSize: 14, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
});