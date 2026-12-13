import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from './layouts/topbar/topbar.component';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, TopbarComponent],
	template: `
		<app-topbar />
		<main class="page-content">
			<router-outlet />
		</main>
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
export class AppComponent {}
