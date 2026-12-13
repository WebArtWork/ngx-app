import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { packageNpm, packageReadme, packages } from './packages.data';

describe('packages', () => {
	it('lists the 15 @wawjs/ngx-* packages once each', () => {
		const names = packages.map(pkg => pkg.name);
		expect(new Set(names).size).toBe(15);
		expect(
			names.every(name => name === `ngx-${packages.find(p => p.name === name)!.slug}`),
		).toBe(true);
	});

	it('has a page folder for every package except translate-firebase', () => {
		const folders = readdirSync(join(process.cwd(), 'src/app/pages'));
		for (const pkg of packages.filter(p => p.slug !== 'translate-firebase')) {
			expect(folders).toContain(pkg.slug);
		}
	});

	it('loads docs with unique slugs', async () => {
		for (const pkg of packages.filter(p => p.docs)) {
			const slugs = (await pkg.docs!()).map(doc => doc.slug);
			expect(slugs.length).toBeGreaterThan(0);
			expect(new Set(slugs).size).toBe(slugs.length);
		}
	});

	it('links to the README in ngx-packages and to npm', () => {
		expect(packageReadme('ngx-ui')).toBe(
			'https://github.com/WebArtWork/ngx-packages/blob/master/projects/ngx-ui/README.md',
		);
		expect(packageNpm('ngx-ui')).toBe('https://www.npmjs.com/package/@wawjs/ngx-ui');
	});
});
