import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAuth } from './ChatProvider';
import { LoggedIn } from './LoggedIn';
import { LoginScreen } from './LoginScreen';
import { useTheme } from './theme';

export function ChatScreens({ onExit }: { onExit: () => void }) {
	const theme = useTheme();
	const { status } = useAuth();

	return (
		<View style={{ flex: 1, paddingTop: 64, paddingHorizontal: 16, backgroundColor: theme.surface.light }}>
			{status === 'restoring' && <ActivityIndicator />}
			{(status === 'loggedOut' || status === 'connecting') && (
				<>
					<Pressable onPress={onExit}>
						<Text style={{ fontSize: 15, color: theme.button.backgroundPrimaryDefault }}>{'< Home'}</Text>
					</Pressable>
					<LoginScreen />
				</>
			)}
			{status === 'loggedIn' && <LoggedIn />}
		</View>
	);
}
