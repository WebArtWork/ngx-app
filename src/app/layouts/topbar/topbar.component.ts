import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FeedbackService } from '@wawjs/ngx-feedback';
import { type Language, LanguageService, TranslateService } from '@wawjs/ngx-translate';
import { ThemeService } from '@wawjs/ngx-ui';
import { packages } from '../../feature/packages/packages.data';

@Component({
	selector: 'app-topbar',
	imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
	templateUrl: './topbar.component.html',
	styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
	private readonly _languageFlagByCode: Record<string, string> = {
		en: '/flags/united-kingdom.svg',
		ua: '/flags/ukraine.svg',
	};

	protected readonly themeService = inject(ThemeService);
	protected readonly feedbackService = inject(FeedbackService);
	protected readonly languageService = inject(LanguageService);
	protected readonly translateService = inject(TranslateService);
	protected readonly packages = packages;

	protected translate(text: string): string {
		return this.translateService.translate(text)();
	}

	protected themeSwitchLabel(): string {
		const mode = this.themeService.mode() === 'light' ? 'dark' : 'light';
		return `${this.translate('Switch to')} ${this.translate(mode)} ${this.translate('mode')}`;
	}

	protected languages(): Language[] {
		return this.languageService.languages();
	}

	protected languageFlag(language: Language): string {
		return this._languageFlagByCode[language.code] || '';
	}

	protected switchLanguageLabel(language: Language): string {
		return this.translateService.translate(`Switch language to ${language.name}`)();
	}

	protected setLanguage(language: string): void {
		void this.translateService.setLanguage(language);
	}

	protected isLanguage(language: string): boolean {
		const current =
			this.languageService.language() || this.languageService.defaultLanguage() || 'en';
		return current === language;
	}

	protected toggleTheme(): void {
		this.themeService.setMode(this.themeService.mode() === 'light' ? 'dark' : 'light');
	}
}
