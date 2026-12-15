import { getThemeSettings, saveThemeSettings, ThemeSettings } from './themes';
import { getSavedSearchEngine } from './search';

export function setupModal(modalId: string, toggleId: string, closeId: string): HTMLDialogElement | null {
	const modal = document.getElementById(modalId) as HTMLDialogElement | null;
	const toggleBtn = document.getElementById(toggleId);
	const closeBtn = document.getElementById(closeId);

	if (!modal || !toggleBtn || !closeBtn) return null;

	toggleBtn.addEventListener('click', () => modal.showModal());
	closeBtn.addEventListener('click', () => modal.close());

	modal.addEventListener('click', (event: MouseEvent) => {
		const rect = modal.getBoundingClientRect();
		const clickedInside = (
			rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
			rect.left <= event.clientX && event.clientX <= rect.left + rect.width
		);
		if (!clickedInside) {
			modal.close();
		}
	});

	return modal;
}

export function initSettings(): void {
	const modal = setupModal('settings-modal', 'settings-toggle', 'settings-close');
	const lightSelect = document.getElementById('light-theme-select') as HTMLSelectElement | null;
	const darkSelect = document.getElementById('dark-theme-select') as HTMLSelectElement | null;
	const engineSelect = document.getElementById('search-engine-select') as HTMLSelectElement | null;

	if (!modal || !lightSelect || !darkSelect || !engineSelect) return;

	const currentPreferences = getThemeSettings();

	lightSelect.value = currentPreferences.preferredLight;
	darkSelect.value = currentPreferences.preferredDark;
	engineSelect.value = getSavedSearchEngine();

	const syncPreferences = () => {
		const updatedSettings: ThemeSettings = {
			preferredLight: lightSelect.value,
			preferredDark: darkSelect.value
		};
		saveThemeSettings(updatedSettings);
	};

	lightSelect.addEventListener('change', syncPreferences);
	darkSelect.addEventListener('change', syncPreferences);

	engineSelect.addEventListener('change', () => {
		localStorage.setItem('selectedSearchEngine', engineSelect.value);
	});
}
