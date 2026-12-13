import type { Route, Routes } from '@angular/router';
import { packages } from './feature/packages/packages.data';

/** The page of each package, one folder per package under pages/. */
const pages: Record<string, Route['loadComponent'] | Route['loadChildren']> = {
	ace: () => import('./pages/ace/ace.component').then(m => m.AcePageComponent),
	core: () => import('./pages/core/core.component').then(m => m.CorePageComponent),
	crud: () => import('./pages/crud/crud.component').then(m => m.CrudPageComponent),
	datetime: () =>
		import('./pages/datetime/datetime.component').then(m => m.DatetimePageComponent),
	fabric: () => import('./pages/fabric/fabric.component').then(m => m.FabricPageComponent),
	feedback: () =>
		import('./pages/feedback/feedback.component').then(m => m.FeedbackPageComponent),
	form: () => import('./pages/form/form.component').then(m => m.FormPageComponent),
	http: () => import('./pages/http/http.component').then(m => m.HttpPageComponent),
	map: () => import('./pages/map/map.component').then(m => m.MapPageComponent),
	rtc: () => import('./pages/rtc/rtc.component').then(m => m.RtcPageComponent),
	socket: () => import('./pages/socket/socket.component').then(m => m.SocketPageComponent),
	tinymce: () => import('./pages/tinymce/tinymce.component').then(m => m.TinymcePageComponent),
	translate: () =>
		import('./pages/translate/translate.component').then(m => m.TranslatePageComponent),
	ui: () => import('./pages/ui/ui.component').then(m => m.UiPageComponent),
};

const packageRoute = (pkg: (typeof packages)[number]): Route => {
	const meta = { title: `@wawjs/${pkg.name}`, description: pkg.description };

	// The editor page ships inside ngx-translate-firebase itself.
	if (pkg.slug === 'translate-firebase') {
		return {
			path: pkg.slug,
			data: { package: pkg.slug, meta },
			loadChildren: () =>
				import('@wawjs/ngx-translate-firebase').then(m => m.translateFirebaseRoutes),
		};
	}

	const children: Routes = [
		{ path: '', loadComponent: pages[pkg.slug] as Route['loadComponent'], data: { meta } },
	];

	if (pkg.docs) {
		children.push({
			path: 'services/:slug',
			loadComponent: () =>
				import('./shared/service-detail/service-detail.component').then(
					m => m.ServiceDetailComponent,
				),
		});
	}

	return {
		path: pkg.slug,
		data: { package: pkg.slug },
		resolve: pkg.docs ? { docs: pkg.docs } : {},
		children,
	};
};

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
		data: {
			meta: {
				title: 'Angular packages',
				description:
					'Live demos and API docs of every @wawjs/ngx-* Angular package from Web Art Work, built from the published versions.',
			},
		},
	},
	...packages.map(packageRoute),
	{ path: '**', redirectTo: '' },
];
