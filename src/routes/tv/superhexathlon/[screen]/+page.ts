import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => [{ screen: '1' }, { screen: '2' }, { screen: '3' }];

export const load: PageLoad = ({ params }) => {
	if (!['1', '2', '3'].includes(params.screen)) error(404);
	// TVs sit left to right: 1, 2, 3. The hub is at the centre of screen 2.
	return { offset: Number(params.screen) - 2 };
};
