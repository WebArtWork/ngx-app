import type { ServiceDoc } from '../docs/docs.interface';

export interface PackageInfo {
	/** Route and folder name: `core` for `@wawjs/ngx-core`. */
	slug: string;
	/** npm name without the scope: `ngx-core`. */
	name: string;
	/** Short label for navigation. */
	label: string;
	description: string;
	/** Loads the API docs of the package; absent when the page is a demo only. */
	docs?: () => Promise<ServiceDoc[]>;
}
