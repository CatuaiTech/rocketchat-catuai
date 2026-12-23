import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from './theme';

export function RoomDivider({ label, accent }: { label: string; accent?: boolean }) {
	const theme = useTheme();
	return (
		<View style={styles.divider}>
			<View style={[styles.line, { backgroundColor: accent ? theme.colors.r400 : theme.stroke.light }]} />
			<Text style={[styles.dividerText, { color: accent ? theme.colors.r400 : theme.font.secondaryInfo }]}>{label}</Text>
			<View style={[styles.line, { backgroundColor: accent ? theme.colors.r400 : theme.stroke.light }]} />
		</View>
	);
}

const styles = StyleSheet.create({
	divider: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
	line: { flex: 1, height: StyleSheet.hairlineWidth },
	dividerText: { fontSize: 12 },
});
