import { render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.mock('$app/env/public', () => {
	return {
		PUBLIC_NO_PROFILE_PICTURE: 'false'
	};
});
vi.mock('$app/state', () => ({
	page: {
		url: new URL('https://example.com'),
		route: { id: '/' }
	}
}));
import Drawer from './Drawer.svelte';

describe('LogoTitle', async () => {
	afterEach(() => {
		vi.clearAllMocks();
		vi.resetModules();
	});
	it('should render with the profile picture', () => {
		const renderResult = render(Drawer);

		expect(screen.getByRole('link', { name: 'Profile' })).toBeVisible();
		expect(screen.getByText('Home')).toBeTruthy();
		expect(screen.getByText('Education')).toBeTruthy();
		expect(screen.getByText('Work experience')).toBeTruthy();
		expect(screen.getByText('Projects')).toBeTruthy();
		expect(screen.getByText('Contributions')).toBeTruthy();
		expect(screen.getByText('Skills')).toBeTruthy();
		expect(screen.getByText('Accounts')).toBeTruthy();
		expect(screen.getByText('My Resume')).toBeTruthy();

		expect(screen.getByText('Theme')).toBeTruthy();

		renderResult.unmount();
	});
});
