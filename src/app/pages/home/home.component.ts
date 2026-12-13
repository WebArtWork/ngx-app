import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
	packageNpm,
	packageReadme,
	packages,
	packageVersion,
} from '../../feature/packages/packages.data';

interface PackageCard {
	slug: string;
	name: string;
	description: string;
	version: string;
	readme: string;
	npm: string;
}

@Component({
	imports: [RouterLink],
	templateUrl: './home.component.html',
	styleUrl: './home.component.scss',
})
export class HomeComponent {
	protected readonly cards: PackageCard[] = packages.map(pkg => ({
		slug: pkg.slug,
		name: `@wawjs/${pkg.name}`,
		description: pkg.description,
		version: packageVersion(pkg.name),
		readme: packageReadme(pkg.name),
		npm: packageNpm(pkg.name),
	}));
}
