import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_NO_PROFILE_PICTURE: {
		public: true,
		static: true,
		schema: (value) => value ?? 'false'
	}
});
