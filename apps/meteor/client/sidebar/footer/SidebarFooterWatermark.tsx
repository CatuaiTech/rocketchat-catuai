import { Box, SidebarFooterContent as FooterContent } from '@rocket.chat/fuselage';

export const SidebarFooterWatermark = () => {
	return (
		<FooterContent>
			<Box>
				<Box color='hint' paddingBlockEnd={4}>
					Catuai Hotel
				</Box>
				<Box color='pure-white' paddingBlockEnd={12}>
					Comunicação interna
				</Box>
			</Box>
		</FooterContent>
	);
};