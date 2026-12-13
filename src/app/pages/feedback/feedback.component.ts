import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeedbackService } from '@wawjs/ngx-feedback';
import { serviceDocs } from './feedback.docs';

interface LandingFeatureGroup {
	title: string;
	description: string;
	items: string[];
}

@Component({
	imports: [RouterLink],
	templateUrl: './feedback.component.html',
	styleUrls: ['../../shared/package-landing/package-landing.scss', './feedback.component.scss'],
})
export class FeedbackPageComponent {
	private readonly _platformId = inject(PLATFORM_ID);

	protected readonly feedbackService = inject(FeedbackService);
	protected readonly copiedKey = signal('');
	protected readonly installCommand = 'npm i @wawjs/ngx-feedback firebase';

	protected readonly services = serviceDocs;
	protected readonly featureGroups: LandingFeatureGroup[] = [
		{
			title: 'What this page is for',
			description: 'A short explanation the team writes, so people understand the page.',
			items: ['feedbackPages/{pageId}', 'set_feedback_page in the webart-work MCP'],
		},
		{
			title: 'Sessions of this page',
			description:
				'Chats where people discuss what the page should have. Anyone can start one.',
			items: ['feedbackSessions', 'feedbackMessages', 'isUsed set by the team'],
		},
		{
			title: 'Whole app',
			description:
				'The globe button next to close shows the chats about the app as a whole, such as a missing page or an idea that is not about one page.',
			items: ["kind: 'idea'", 'page id <projectId>_new', "FeedbackService.tab set to 'idea'"],
		},
		{
			title: 'Screenshots and files',
			description:
				'Point at a part of the page: drag a rectangle or click an element, and the chat gets a screenshot of exactly that part, with its position and CSS selector.',
			items: [
				'Up to 5 files of 5 MB',
				'Cloudflare R2 container ngx-feedback',
				'upload option for your own storage',
			],
		},
	];

	protected readonly usageCopy = `// app.config.ts
import { provideNgxFeedback } from '@wawjs/ngx-feedback';

export const appConfig: ApplicationConfig = {
	providers: [provideRouter(routes), provideNgxFeedback({ projectId: 'YOUR_PROJECT_ID' })],
};

// app.ts: place the panel once in the root component
import { FeedbackComponent } from '@wawjs/ngx-feedback';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, FeedbackComponent],
	template: \`<router-outlet /><ngx-feedback />\`,
})
export class App {}`;

	protected readonly ownFirebaseCopy = `provideNgxFeedback({
	projectId: 'shop', // any id you choose
	firebase: environment.feedbackFirebase, // the web config of your Firebase project
	// screenshots and files: store them yourself and return the URL
	upload: async ({ file, name, sessionId }) => myStorage.save(\`feedback/\${sessionId}/\${name}\`, file),
});`;

	protected readonly buttonCopy = `import { FeedbackService } from '@wawjs/ngx-feedback';

protected readonly feedbackService = inject(FeedbackService);

// <button type="button" (click)="feedbackService.open()">Feedback</button>`;

	protected copy(key: string, value: string): void {
		if (!isPlatformBrowser(this._platformId) || !navigator?.clipboard) {
			return;
		}

		navigator.clipboard.writeText(value).then(() => {
			this.copiedKey.set(key);
			setTimeout(() => {
				if (this.copiedKey() === key) {
					this.copiedKey.set('');
				}
			}, 1500);
		});
	}
}
