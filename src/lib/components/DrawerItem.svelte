<script lang="ts">
	import type { RouteId } from '$app/types';
	import { page } from '$app/state';
	import { changeUrlPath } from '$lib/services/redirect';
	import { Icon, type IconSource } from '@steeze-ui/svelte-icon';

	const { href, text, icon }: { href: RouteId; text: string; icon: IconSource } = $props();

	const isActive = (routeId: string | null): boolean => {
		const path = routeId ?? '';
		if (href === '/') {
			return ['', '/'].includes(path);
		}
		return path.startsWith(href);
	};

	const active = $derived(isActive(page.route.id));
	const url = $derived(changeUrlPath(href));
</script>

<li>
	<a
		class:active
		class:bg-neutral={active}
		class:text-neutral-content={active}
		class="rounded-md"
		href={url}
		onclick={() => {
			document.getElementById('drawer')?.click();
		}}
	>
		<Icon src={icon} size="25" theme={active ? 'solid' : undefined} class="primary" />
		{text}
	</a>
</li>
