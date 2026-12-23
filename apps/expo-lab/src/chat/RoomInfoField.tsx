import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from './theme';

export function RoomInfoField({ label, value }: { label: string; value?: string }) {
	const theme = useTheme();
	if (!value) return null;
	return (
		<View style={styles.field}>
			<Text style={[styles.label, { color: theme.font.secondaryInfo }]}>{label}</Text>
			<Text style={[styles.value, { color: theme.font.default }]}>{value}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	field: { paddingVertical: 8 },
	label: { fontSize: 12 },
	value: { fontSize: 16 },
});
