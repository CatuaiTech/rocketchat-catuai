import { Button } from '@rocket.chat/fuselage';
import type { ReactNode } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import type { ChatMessage } from '../types';
import { useToggleReaction } from './MessageActions';
import { MessageRow } from './MessageRow';
import { useSDK } from './sdk';
import { useTheme } from './theme';

type Props = {
	title: string;
	messages: ChatMessage[];
	loading: boolean;
	emptyText: string;
	header?: ReactNode;
	onBack: () => void;
	onOpenUser: (username: string) => void;
};

export function MessageListScreen({ title, messages, loading, emptyText, header, onBack, onOpenUser }: Props) {
	const theme = useTheme();
	const { serverUrl, uid, token } = useSDK();
	const headers = { 'X-User-Id': uid, 'X-Auth-Token': token };
	const toggleReaction = useToggleReaction();

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Button icon='arrow-back' square size='small' onPress={onBack} />
				<Text style={[styles.title, { color: theme.font.default }]}>{title}</Text>
			</View>
			{header}
			{loading && <ActivityIndicator />}
			{!loading && messages.length === 0 && <Text style={[styles.empty, { color: theme.font.secondaryInfo }]}>{emptyText}</Text>}
			<FlatList
				data={messages}
				keyExtractor={(m) => m._id}
				renderItem={({ item }) => (
					<MessageRow
						message={item}
						sequential={false}
						serverUrl={serverUrl}
						headers={headers}
						onLongPress={() => undefined}
						onToggleReaction={(message, emoji) => void toggleReaction(message, emoji)}
						onOpenUser={onOpenUser}
					/>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1 },
	header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 8 },

	title: { flex: 1, fontSize: 18, fontWeight: '700' },
	empty: { fontSize: 14, textAlign: 'center', paddingVertical: 24 },
});
