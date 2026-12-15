import { initThemes } from './themes';
import { initSettings, setupModal } from './settings';
import { initSearchEngine, updateSearchPrefixState, handleSearch, clearSearchInput } from './search';
import { renderServicesDashboard, checkLocalServices } from './services';

function updateClockDisplay(): void {
	const dateTimeDisplay = document.getElementById('datetime-display');
	if (!dateTimeDisplay) return;

	const now = new Date();

	const weekday = now.toLocaleString('en-US', { weekday: 'long' });
	const day = now.toLocaleString('en-US', { day: '2-digit' });
	const month = now.toLocaleString('en-US', { month: '2-digit' });
	const year = now.toLocaleString('en-US', { year: 'numeric' });

	const timeString = now.toLocaleTimeString('en-US', {
		hour12: false,
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit'
	});

	dateTimeDisplay.textContent = `${weekday}, ${timeString} | ${day}/${month}/${year}`;
}

document.addEventListener('DOMContentLoaded', () => {
	initThemes();
	initSettings();
	initSearchEngine();
	setupModal('help-modal', 'help-toggle', 'help-close');
	renderServicesDashboard();
	checkLocalServices();

	updateClockDisplay();
	setInterval(updateClockDisplay, 1000);

	const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
	const settingsModal = document.getElementById('settings-modal') as HTMLDialogElement | null;
	const helpModal = document.getElementById('help-modal') as HTMLDialogElement | null;

	if (!searchInput) return;

	searchInput.addEventListener('input', () => {
		updateSearchPrefixState(searchInput.value);
	});

	document.addEventListener('keydown', (event: KeyboardEvent) => {
		if (document.activeElement?.tagName === 'SELECT') return;

		if (event.key === 'Escape') {
			if (settingsModal?.open) settingsModal.close();
			if (helpModal?.open) helpModal.close();
		} else if (event.key === ' ' && document.activeElement !== searchInput) {
			event.preventDefault();
			searchInput.focus();
		} else if (event.key === 'Enter' && document.activeElement === searchInput) {
			event.preventDefault();
			handleSearch(searchInput.value);
		} else if (event.key === 'c' && event.ctrlKey) {
			event.preventDefault();
			clearSearchInput(searchInput);
		}
	});
});
