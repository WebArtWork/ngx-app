import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { MetaService } from '@wawjs/ngx-core';
import { FeedbackComponent } from '@wawjs/ngx-feedback';
import { filter } from 'rxjs';
import { SITE_URL } from './app.config';
import { TopbarComponent } from './layouts/topbar/topbar.component';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, TopbarComponent, FeedbackComponent],
	template: `
		<app-topbar />
		<main class="page-content">
			<router-outlet />
		</main>
		<ngx-feedback />
	`,
	styles: `
		:host {
			display: block;
			min-height: 100dvh;
		}

		.page-content {
			padding-top: 8px;
		}
	`,
})
export class AppComponent {
	// ngx-core 22.0.17 applies route meta (applyFromRoutes) only once MetaService exists, and nothing
	// creates it before the first navigation. Remove when provideNgxCore() creates it itself.
	private readonly _metaService = inject(MetaService);
	private readonly _document = inject(DOCUMENT);

	constructor() {
		// MetaService.setLink() runs only in the browser, so prerendered pages would have no canonical.
		inject(Router)
			.events.pipe(
				filter(event => event instanceof NavigationEnd),
				takeUntilDestroyed(),
			)
			.subscribe(event => this._setCanonical(event.urlAfterRedirects));
	}

	private _setCanonical(url: string): void {
		const path = url.split(/[?#]/)[0].replace(/^\//, '');
		let link = this._document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

		if (!link) {
			link = this._document.createElement('link');
			link.setAttribute('rel', 'canonical');
			this._document.head.appendChild(link);
		}

		// GitHub Pages serves every page as a folder and redirects /core to /core/.
		link.setAttribute('href', SITE_URL + (path ? `${path}/` : ''));
	}
}
