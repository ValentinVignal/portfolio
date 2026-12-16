import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
	plugins: [
		sveltekit({
			adapter: adapter(),
			paths: {
				base: process.env.NODE_ENV === 'production' ? '/portfolio' : ''
			}
		}),
		svelteTesting()
	],
	test: {
		environment: 'happy-dom',
		exclude: ['**/node_modules/**', 'tests/**'],
		setupFiles: ['./vitest-setup.ts']
	},
	resolve: {
		conditions: mode === 'test' ? ['browser'] : [],
		alias: {
			$app: path.resolve(__dirname, '__mocks__/app'),
			$lib: path.resolve(__dirname, 'src/lib'),
			'$env/static/public': path.resolve(__dirname, '__mocks__/env/static/public'),
			// Explicit alias to MSW's node entry to avoid conditional-exports resolution
			// issues in the test environment.
			'msw/node': path.resolve(__dirname, 'node_modules/msw/lib/node/index.js')
		}
	}
}));
