import type { ServiceDoc } from '../../feature/docs/docs.interface';

export const serviceDocs: ServiceDoc[] = [
	{
		slug: 'provide-ngx-feedback',
		name: 'provideNgxFeedback',
		description:
			'Sets up the feedback panel once for the whole app: project id, storage, hotkey, visibility and texts.',
		summary:
			'provideNgxFeedback() registers the configuration and starts FeedbackService with the app, so the hotkey works on every page. Firestore and the user are asked for only when the panel opens or someone writes.',
		highlights: [
			'One call in `app.config.ts`; place `<ngx-feedback />` once in the root component.',
			'Without a `firebase` option the feedback is stored in the webart-work Firebase project.',
			'The Firebase SDK is loaded with `import()` on first use, so it is not in the main bundle.',
		],
		config: [
			'`projectId` (required): groups the feedback of one app. With the default storage it is a project id of the webart-work MCP.',
			'`firebase`: the web config of your own Firebase project. You then add the shipped `firestore.rules` to it.',
			"`hotkey`: defaults to `alt+shift+f`; `''` turns it off.",
			'`visible`: `() => boolean`, who may see the panel. Read in a `computed`, so signals work.',
			'`texts`: translated texts of the panel (`NgxFeedbackTexts`); missing ones fall back to English.',
			'`upload`: `({ file, name, projectId, sessionId }) => Promise<url>` stores screenshots and files. Defaults to the it.webart.work API with the default storage; with your own Firebase project pass one, or the attach and area buttons stay hidden. `false` turns files off.',
			"`apiUrl`: the API of the default upload, `'https://it.webart.work'`.",
			'`appName`, `firestore`, `user`: advanced overrides of the Firebase app, the Firestore helpers and the signed-in user.',
		],
		availableItems: ['provide-ngx-feedback.ts', 'feedback.interface.ts'],
		properties: [
			{
				name: 'NgxFeedbackConfig',
				signature: 'interface NgxFeedbackConfig',
				description: 'The options of provideNgxFeedback().',
				category: 'Configuration',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'NGX_FEEDBACK_CONFIG',
				signature: 'InjectionToken<NgxFeedbackConfig>',
				description: 'The token that holds the configuration.',
				category: 'Configuration',
				docType: 'Const',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'NgxFeedbackTexts',
				signature: 'interface NgxFeedbackTexts',
				description:
					'Every visible text of the panel, for translations. Since 22.2.0 `global` (the globe button) and `wholeApp` (its title); `thisPage` and `ideas` are deprecated and no longer shown.',
				category: 'Configuration',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'DEFAULT_FEEDBACK_TEXTS',
				signature: 'const DEFAULT_FEEDBACK_TEXTS: NgxFeedbackTexts',
				description: 'The English texts used when `texts` leaves one out.',
				category: 'Configuration',
				docType: 'Const',
				sourceFile: 'feedback.interface.ts',
			},
		],
		methods: [
			{
				name: 'provideNgxFeedback',
				signature: 'provideNgxFeedback(config: NgxFeedbackConfig): EnvironmentProviders',
				description:
					'Registers the configuration and starts the hotkey listener with the app.',
				category: 'Setup',
				sourceFile: 'provide-ngx-feedback.ts',
				example: `import { provideNgxFeedback } from '@wawjs/ngx-feedback';

export const appConfig: ApplicationConfig = {
	providers: [provideRouter(routes), provideNgxFeedback({ projectId: 'YOUR_PROJECT_ID' })],
};`,
			},
		],
		sections: [
			{
				title: 'Your own Firebase project',
				items: [
					'Copy the functions and match blocks of `node_modules/@wawjs/ngx-feedback/firestore.rules` into your rules and deploy them.',
					'Enable Anonymous sign-in, or pass your own `user`.',
					'Create a `feedbackTeam/{uid}` document for each account that may reply and mark messages used.',
					'Read the feedback yourself in `feedbackSessions` and `feedbackMessages`: the webart-work MCP does not see it.',
					'For screenshots and files pass `upload`: the it.webart.work API accepts webart-work sign-ins only.',
				],
				example: `provideNgxFeedback({
	projectId: 'shop',
	firebase: environment.feedbackFirebase,
	upload: async ({ file, name, sessionId }) => myStorage.save(\`feedback/\${sessionId}/\${name}\`, file),
});`,
			},
		],
		code: `import { provideNgxFeedback } from '@wawjs/ngx-feedback';

provideNgxFeedback({
	projectId: 'YOUR_PROJECT_ID',
	hotkey: 'alt+shift+f',
	visible: () => true,
});`,
	},
	{
		slug: 'feedback-service',
		name: 'FeedbackService',
		description:
			'The state of the panel as signals: open or closed, the current page, its sessions, the whole-app sessions and messages.',
		summary:
			'FeedbackService listens for the hotkey and router changes in the browser only, and reads Firestore live while the panel is open. It writes sessions and messages with an anonymous user unless the app passes its own.',
		highlights: [
			'Open the panel from your own button with `inject(FeedbackService).open()`.',
			'Listeners run only while the panel is open; nothing starts during SSR.',
			'The name a person types is kept in localStorage, the rest in Firestore.',
		],
		availableItems: ['feedback.service.ts'],
		properties: [
			{
				name: 'tab',
				signature: 'readonly tab: WritableSignal<FeedbackKind>',
				description:
					"'page' shows the sessions of this page, 'idea' the sessions about the whole app (the globe button).",
				category: 'State',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'isOpen',
				signature: 'readonly isOpen: WritableSignal<boolean>',
				description: 'Whether the panel is open.',
				category: 'State',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'isVisible',
				signature: 'readonly isVisible: Signal<boolean>',
				description:
					'The result of the `visible` option; open() does nothing when it is false.',
				category: 'State',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'path / pageId',
				signature: 'readonly path: Signal<string>; readonly pageId: Signal<string>',
				description: 'The route path of the current page and its feedback page id.',
				category: 'State',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'page / sessions / ideas / messages',
				signature: 'Signal<FeedbackPage | null>, Signal<FeedbackSession[]>, ...',
				description:
					'The page explanation, the sessions of this page, the sessions about the whole app (`ideas`) and the messages of the open session.',
				category: 'State',
				sourceFile: 'feedback.service.ts',
			},
		],
		methods: [
			{
				name: 'open',
				signature: 'open(): void',
				description: 'Opens the panel when it is visible for this user.',
				category: 'Panel',
				sourceFile: 'feedback.service.ts',
				example: `import { FeedbackService } from '@wawjs/ngx-feedback';

protected readonly feedbackService = inject(FeedbackService);

// <button type="button" (click)="feedbackService.open()">Feedback</button>`,
			},
			{
				name: 'close / toggle',
				signature: 'close(): void; toggle(): void',
				description: 'Closes the panel, or switches it, as the hotkey does.',
				category: 'Panel',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'select',
				signature: 'select(sessionId: string | null): void',
				description: 'Opens a session, or goes back to the list with null.',
				category: 'Sessions',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'start',
				signature:
					"start(title: string, kind: FeedbackKind = 'page'): Promise<string | null>",
				description:
					"Starts a session about this page, or about a page that does not exist yet with kind 'idea', and opens it.",
				details: ['The title is trimmed to 120 characters.'],
				category: 'Sessions',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'send',
				signature: 'send(text: string, drafts?: FeedbackDraft[]): Promise<boolean>',
				description:
					'Uploads the files first, then sends the message with them to the open session.',
				details: [
					'The text is trimmed to 2000 characters and may be empty when files are attached.',
					'At most 5 files of 5 MB: images, PDF and plain text.',
				],
				category: 'Sessions',
				sourceFile: 'feedback.service.ts',
			},
			{
				name: 'setName',
				signature: 'setName(name: string): void',
				description:
					'Sets the name shown with the messages of this person, up to 60 characters.',
				category: 'Sessions',
				sourceFile: 'feedback.service.ts',
			},
		],
		code: `import { FeedbackService } from '@wawjs/ngx-feedback';

private readonly _feedbackService = inject(FeedbackService);

openFeedback() {
	this._feedbackService.open();
}`,
	},
	{
		slug: 'feedback-component',
		name: 'FeedbackComponent',
		description: 'The panel itself: `<ngx-feedback />`, placed once in the root component.',
		summary:
			'FeedbackComponent renders the panel while it is open: what the page is for, the sessions of this page and the chat of the open session. The globe button next to close switches to the sessions about the whole app. It is a named dialog; Escape closes it and focus returns where it was.',
		highlights: [
			'Place it once, next to the router outlet.',
			'Touch targets are at least 44 px and every control has a label.',
			'It renders nothing while the panel is closed.',
		],
		availableItems: ['feedback.component.ts'],
		methods: [
			{
				name: 'ngx-feedback',
				signature: '<ngx-feedback />',
				description: 'The panel. It reads everything from FeedbackService.',
				category: 'UI',
				docType: 'Component',
				sourceFile: 'feedback.component.ts',
				example: `import { FeedbackComponent } from '@wawjs/ngx-feedback';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, FeedbackComponent],
	template: \`<router-outlet /><ngx-feedback />\`,
})
export class App {}`,
			},
		],
		code: `<router-outlet />
<ngx-feedback />`,
	},
	{
		slug: 'feedback-data',
		name: 'Data and helpers',
		description:
			'The Firestore collections, their document types, page ids and the Firebase helpers of the package.',
		summary:
			'Feedback lives in three collections: `feedbackPages` (written by the team), `feedbackSessions` and `feedbackMessages` (written by anyone signed in). A page id is the project id and the route path with `/` as `~`.',
		highlights: [
			'Sessions and messages are public: do not ask people for private data.',
			'Messages have no status, only `isUsed`, set by the team.',
			'No Firestore indexes are needed: the panel filters by equality only.',
		],
		availableItems: ['feedback.interface.ts', 'feedback.utils.ts', 'feedback.firebase.ts'],
		properties: [
			{
				name: 'FeedbackSession',
				signature: 'interface FeedbackSession',
				description:
					'`projectId`, `pageId`, `path`, `kind` (`page` or `idea`), `title`, `userId`, `userName`, `createdAt`.',
				category: 'Documents',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'FeedbackMessage',
				signature: 'interface FeedbackMessage',
				description:
					'`projectId`, `sessionId`, `pageId`, `userId`, `userName`, `text`, `createdAt`, `isUsed`, `fromTeam`, and `attachments` when files were sent.',
				category: 'Documents',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'FeedbackAttachment / FeedbackArea',
				signature: 'interface FeedbackAttachment { url; name; mime; size; area? }',
				description:
					'A stored file of a message. A screenshot also has `area`: `x`, `y`, `width`, `height` in page pixels, the viewport size and a CSS `selector` of the element in it.',
				category: 'Documents',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'FeedbackPage',
				signature: 'interface FeedbackPage',
				description:
					'What a page is for: `projectId`, `path`, `title`, `info`, `updatedAt`.',
				category: 'Documents',
				docType: 'Interface',
				sourceFile: 'feedback.interface.ts',
			},
			{
				name: 'WEBART_WORK_FIREBASE',
				signature: 'const WEBART_WORK_FIREBASE: FeedbackFirebaseOptions',
				description:
					'The public web config of the webart-work Firebase project, the default storage.',
				category: 'Firebase',
				docType: 'Const',
				sourceFile: 'feedback.firebase.ts',
			},
			{
				name: 'FEEDBACK_FIREBASE_APP',
				signature: "const FEEDBACK_FIREBASE_APP = 'ngx-feedback'",
				description: 'The name of the second Firebase app the package creates.',
				category: 'Firebase',
				docType: 'Const',
				sourceFile: 'feedback.firebase.ts',
			},
		],
		methods: [
			{
				name: 'feedbackPath',
				signature: 'feedbackPath(url: string): string',
				description:
					'A route path without query and hash, with one leading slash: `/products/12`.',
				category: 'Helpers',
				sourceFile: 'feedback.utils.ts',
			},
			{
				name: 'feedbackPageId',
				signature: 'feedbackPageId(projectId: string, url: string): string',
				description:
					'`<projectId>_<path with / as ~>`, because a Firestore id can not hold a slash.',
				category: 'Helpers',
				sourceFile: 'feedback.utils.ts',
			},
			{
				name: 'feedbackIdeaPageId',
				signature: 'feedbackIdeaPageId(projectId: string): string',
				description:
					'`<projectId>_new`, the page id of sessions about the whole app (behind the globe button).',
				category: 'Helpers',
				sourceFile: 'feedback.utils.ts',
			},
			{
				name: 'captureArea / feedbackArea',
				signature: 'captureArea(document: Document, rect: FeedbackRect): Promise<Blob>',
				description:
					'A screenshot of a part of the page without the panel (`modern-screenshot`, loaded on first use), and where that part is on the page.',
				category: 'Helpers',
				sourceFile: 'feedback.capture.ts',
			},
			{
				name: 'parseHotkey / matchesHotkey',
				signature: 'parseHotkey(value: string): FeedbackHotkey | null',
				description:
					'Parses a combination such as `alt+shift+f` and checks a keyboard event against it.',
				category: 'Helpers',
				sourceFile: 'feedback.utils.ts',
			},
		],
		code: `import { feedbackPageId } from '@wawjs/ngx-feedback';

feedbackPageId('shop', '/products/12?tab=info');
// 'shop_~products~12'`,
	},
];

export const serviceDocMap = new Map(serviceDocs.map(doc => [doc.slug, doc]));
