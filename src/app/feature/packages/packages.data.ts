import versions from '../../../data/packages/versions.json';
import type { PackageInfo } from './packages.interface';

/** Every @wawjs/ngx-* package with a page in this app, in navigation order. */
export const packages: PackageInfo[] = [
	{
		slug: 'core',
		name: 'ngx-core',
		label: 'Core',
		description:
			'Angular utility library for feature-oriented services, UI primitives, and app-level configuration.',
		docs: () => import('../../pages/core/core.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'http',
		name: 'ngx-http',
		label: 'HTTP',
		description:
			'Angular transport package for shared HttpService and NetworkService configuration.',
		docs: () => import('../../pages/http/http.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'crud',
		name: 'ngx-crud',
		label: 'CRUD',
		description:
			'Angular CRUD package for signal-first collections, optimistic local writes, Mongo-compatible IDs, and offline queue replay.',
		docs: () => import('../../pages/crud/crud.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'ui',
		name: 'ngx-ui',
		label: 'UI',
		description:
			'Angular UI components and services: theme, controls, overlays, table, icons, and the file picker.',
		docs: () => import('../../pages/ui/ui.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'form',
		name: 'ngx-form',
		label: 'Form',
		description:
			'Dynamic forms built from a schema, with custom field templates and form modals.',
	},
	{
		slug: 'map',
		name: 'ngx-map',
		label: 'Map',
		description:
			'Angular map package for Google Maps display, markers, address search, and Photon geocoding.',
	},
	{
		slug: 'translate',
		name: 'ngx-translate',
		label: 'Translate',
		description:
			'Angular language and runtime translation library with signal-based APIs and SSR-safe behavior.',
		docs: () => import('../../pages/translate/translate.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'translate-firebase',
		name: 'ngx-translate-firebase',
		label: 'Translate Firebase',
		description:
			'Translation overrides stored in Firestore, with an editor page. This demo uses an in-memory Firestore.',
	},
	{
		slug: 'datetime',
		name: 'ngx-datetime',
		label: 'Datetime',
		description:
			'Angular datetime package for TimeService formatting, ranges, arithmetic, and calendar helpers.',
		docs: () => import('../../pages/datetime/datetime.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'socket',
		name: 'ngx-socket',
		label: 'Socket',
		description:
			'Angular realtime package for SSR-safe Socket.IO connection setup and event handling.',
		docs: () => import('../../pages/socket/socket.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'rtc',
		name: 'ngx-rtc',
		label: 'RTC',
		description:
			'Angular WebRTC package for SSR-safe local media setup and peer connection workflows.',
		docs: () => import('../../pages/rtc/rtc.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'ace',
		name: 'ngx-ace',
		label: 'Ace',
		description:
			'Angular Ace editor package with standalone providers, lazy-loaded modes and themes, and SSR-safe runtime guards.',
		docs: () => import('../../pages/ace/ace.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'fabric',
		name: 'ngx-fabric',
		label: 'Fabric',
		description:
			'Angular Fabric.js package with focused canvas bindings, standalone providers, and theme modes.',
		docs: () => import('../../pages/fabric/fabric.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'tinymce',
		name: 'ngx-tinymce',
		label: 'TinyMCE',
		description:
			'Angular TinyMCE package with standalone providers, lazy script loading, form integration, and SSR-safe runtime guards.',
		docs: () => import('../../pages/tinymce/tinymce.docs').then(m => m.serviceDocs),
	},
	{
		slug: 'feedback',
		name: 'ngx-feedback',
		label: 'Feedback',
		description:
			'Feedback chats on every page of an Angular app, opened with Alt+Shift+F and stored in Firestore.',
		docs: () => import('../../pages/feedback/feedback.docs').then(m => m.serviceDocs),
	},
];

/** The installed version of a package, written by tools/package-versions.mjs. */
export function packageVersion(name: string): string {
	return (versions as Record<string, string>)[name] ?? '';
}

export const packageReadme = (name: string): string =>
	`https://github.com/WebArtWork/ngx-packages/blob/master/projects/${name}/README.md`;

export const packageNpm = (name: string): string => `https://www.npmjs.com/package/@wawjs/${name}`;
