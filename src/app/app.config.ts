import { type ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { provideNgxAce } from '@wawjs/ngx-ace';
import { provideNgxCore } from '@wawjs/ngx-core';
import { provideNgxCrud } from '@wawjs/ngx-crud';
import { provideNgxDatetime } from '@wawjs/ngx-datetime';
import { provideNgxFabric } from '@wawjs/ngx-fabric';
import { provideNgxFeedback } from '@wawjs/ngx-feedback';
import { provideNgxForm } from '@wawjs/ngx-form';
import { provideNgxHttp } from '@wawjs/ngx-http';
import { provideNgxMap } from '@wawjs/ngx-map';
import { provideNgxRtc } from '@wawjs/ngx-rtc';
import { provideNgxSocket } from '@wawjs/ngx-socket';
import { provideNgxTinymce } from '@wawjs/ngx-tinymce';
import { provideTranslate } from '@wawjs/ngx-translate';
import { provideTranslateFirebase } from '@wawjs/ngx-translate-firebase';
import { provideTheme } from '@wawjs/ngx-ui';
import { routes } from './app.routes';
import { createMemoryFirestore } from './feature/translate-firebase/memory-firestore';

export const SITE_URL = 'https://ngx-app.webart.work/';

/** The ngx-app project in the webart-work MCP; feedback from every page is stored under it. */
export const FEEDBACK_PROJECT_ID = 'rrNq6P8BiS8ENCUQEnXh';

// ngx-translate-firebase needs a Firestore; the demo keeps one in memory so it runs without a project.
const firestore = createMemoryFirestore({
	translations: [{ sourceText: 'Dashboard', translations: { en: 'Dashboard (custom)' } }],
});

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideRouter(
			routes,
			// Package pages read the docs that their parent route resolves.
			withRouterConfig({ paramsInheritanceStrategy: 'always' }),
			withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
		),
		provideNgxCore({
			meta: {
				applyFromRoutes: true,
				useTitleSuffix: true,
				defaults: {
					title: 'ngx-app',
					titleSuffix: ' | Web Art Work',
					description:
						'Live demos and API docs of every @wawjs/ngx-* Angular package from Web Art Work.',
					image: `${SITE_URL}logo.png`,
					links: { canonical: SITE_URL },
				},
			},
		}),
		provideTheme(),
		provideTranslate({
			defaultLanguage: 'en',
			languages: [
				{ code: 'en', name: 'English', nativeName: 'English' },
				{ code: 'ua', name: 'Ukrainian', nativeName: 'Українська' },
			],
			folder: '/i18n/',
		}),
		provideTranslateFirebase({
			firestore: () => firestore,
			// Folders that a page loads on its own are listed so the key selector offers them too.
			folders: ['/i18n/extra/'],
		}),
		// The feedback panel of every page: Alt+Shift+F or the Feedback button in the top bar. Stored in the
		// webart-work Firebase project; the team reads it with the webart-work MCP (list_feedback).
		provideNgxFeedback({ projectId: FEEDBACK_PROJECT_ID }),
		provideNgxHttp(),
		provideNgxCrud(),
		provideNgxForm(),
		provideNgxDatetime(),
		provideNgxSocket(),
		provideNgxRtc(),
		provideNgxMap({
			photonUrl: '/api/proton',
			predictionLimit: 7,
			resolveUserLocation: false,
		}),
		provideNgxAce({
			mode: 'javascript',
			theme: 'github',
			useWorker: false,
			showPrintMargin: false,
			fontSize: 14,
			minLines: 12,
		}),
		provideNgxFabric({
			selectionColor: 'rgba(37, 99, 235, 0.16)',
			renderOnAddRemove: true,
			preserveObjectStacking: true,
		}),
		provideNgxTinymce({
			baseURL: 'https://cdn.tiny.cloud/1/no-api-key/tinymce/7/',
			fileName: 'tinymce.min.js',
			config: {
				menubar: false,
				plugins: 'lists link table code',
				toolbar: 'undo redo | bold italic underline | bullist numlist | link table | code',
			},
		}),
	],
};
