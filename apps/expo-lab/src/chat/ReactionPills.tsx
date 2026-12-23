import { useUser } from '@rocket.chat/ui-contexts';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ChatMessage } from '../types';
import { EMOJI } from './emoji';
import { useTheme } from './theme';

type Props = { reactions: ChatMessage['reactions']; onToggle: (emoji: string) => void };

export function ReactionPills({ reactions, onToggle }: Props) {
	const theme = useTheme();
	const user = useUser();
	const username = user?.username;
	const entries = Object.entries(reactions ?? {});
	if (!entries.length) return null;

	return (
		<View style={styles.pills}>
			{entries.map(([emoji, { usernames }]) => (
				<Pressable
					key={emoji}
					onPress={() => onToggle(emoji)}
					style={[
						styles.pill,
						{ borderColor: theme.stroke.light },
						!!username &&
							usernames.includes(username) && { borderColor: theme.button.backgroundPrimaryDefault, backgroundColor: theme.status.info },
					]}
				>
					<Text style={[styles.pillText, { color: theme.font.default }]}>{`${EMOJI[emoji] ?? emoji} ${usernames.length}`}</Text>
				</Pressable>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, paddingVertical: 4 },
	pill: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
	pillText: { fontSize: 13 },
});
