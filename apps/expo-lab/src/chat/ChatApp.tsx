import { ChatProvider } from './ChatProvider';
import { ChatScreens } from './ChatScreens';

export function ChatApp({ onExit }: { onExit: () => void }) {
	return (
		<ChatProvider>
			<ChatScreens onExit={onExit} />
		</ChatProvider>
	);
}
