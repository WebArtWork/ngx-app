import { RenderMode, type ServerRoute } from '@angular/ssr';
import { packages } from './feature/packages/packages.data';

export const serverRoutes: ServerRoute[] = [
	...packages
		.filter(pkg => pkg.docs)
		.map((pkg): ServerRoute => ({
			path: `${pkg.slug}/services/:slug`,
			renderMode: RenderMode.Prerender,
			getPrerenderParams: async () => (await pkg.docs!()).map(doc => ({ slug: doc.slug })),
		})),
	{ path: '**', renderMode: RenderMode.Prerender },
];
