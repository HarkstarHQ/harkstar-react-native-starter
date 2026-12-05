import { StyleSheet } from 'react-native';

export const colors = {
  page: '#f9f9f7',
  card: '#ffffff',
  ink: '#0b0b0b',
  inkSecondary: '#52514e',
  muted: '#6b6a65',
  line: 'rgba(11, 11, 11, 0.10)',
  brand: '#b45309',
  brandWash: '#fdf3e7',
};

export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page },
  content: { padding: 20, gap: 16 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    gap: 8,
  },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  heading: { fontSize: 13, fontWeight: '600', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.6 },
  body: { fontSize: 15, lineHeight: 22, color: colors.inkSecondary },
  strong: { fontSize: 16, fontWeight: '600', color: colors.ink },
  hint: { fontSize: 13, lineHeight: 19, color: colors.muted },
  button: { backgroundColor: colors.brand, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  secondaryButtonText: { color: colors.ink, fontSize: 16, fontWeight: '600' },
});
