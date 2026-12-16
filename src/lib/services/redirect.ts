import { goto } from '$app/navigation';
import { building } from '$app/env';
import { resolve } from '$app/paths';
import { page } from '$app/state';
import type { RouteId } from '$app/types';
import type { SkillId } from '$lib/data/skills';

type ReadonlyUrl = {
	href: string;
	searchParams: Pick<URLSearchParams, 'getAll'>;
};

export const changeUrlPath = (path: RouteId): string => {
	return `${resolve(path)}${building ? '' : page.url.search}`;
};

export const changeUrlSkill = (url: ReadonlyUrl, skillId: SkillId): URL => {
	const newUrl = new URL(url.href);
	const selectedSkills = url.searchParams.getAll('skill');
	if (selectedSkills.includes(skillId)) {
		newUrl.searchParams.delete('skill', skillId);
	} else {
		newUrl.searchParams.append('skill', skillId);
	}
	return newUrl;
};

export const selectSkill = (url: ReadonlyUrl, skillId: SkillId): void => {
	goto(changeUrlSkill(url, skillId), { reset: false });
};
