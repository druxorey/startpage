const SEARCH_PREFIXES: Record<string, string> = {
	's/': '',
	'r/': 'https://www.reddit.com/search/?q=',
	'g/': 'https://www.github.com/search/?q=',
	'y/': 'https://www.youtube.com/search/?q=',
	'i/': 'https://www.google.com/search?tbm=isch&q=',
	'a/': 'https://wiki.archlinux.org/index.php?search='
};

const PREFIX_DESCRIPTIONS: Record<string, string> = {
	's/': 'Default Web Search',
	'r/': 'Reddit',
	'g/': 'GitHub',
	'y/': 'YouTube',
	'i/': 'Google Images',
	'a/': 'Arch Wiki'
};

export function getSavedSearchEngine(): string {
	return localStorage.getItem('selectedSearchEngine') || 'https://google.com/search?q=';
}

function getMatchedPrefix(value: string): string | undefined {
	const lower = value.toLowerCase();
	return Object.keys(SEARCH_PREFIXES).find(prefix => lower.startsWith(prefix));
}

function applyDefaultPlaceholder(inputElement: HTMLInputElement): void {
	const engineUrl = getSavedSearchEngine();
	let engineName = 'Google';
	if (engineUrl.includes('duckduckgo.com')) {
		engineName = 'DuckDuckGo';
	} else if (engineUrl.includes('search.brave.com')) {
		engineName = 'Brave Search';
	}
	inputElement.placeholder = `Search with ${engineName}`;
}

export function initSearchEngine(): void {
	const selectElement = document.getElementById('search-engine-select') as HTMLSelectElement | null;
	const inputElement = document.getElementById('search-input') as HTMLInputElement | null;

	if (!inputElement) return;

	const savedEngine = getSavedSearchEngine();
	if (selectElement) {
		selectElement.value = savedEngine;
		selectElement.addEventListener('change', () => {
			localStorage.setItem('selectedSearchEngine', selectElement.value);
			if (!inputElement.classList.contains('has-prefix')) {
				applyDefaultPlaceholder(inputElement);
			}
		});
	}

	applyDefaultPlaceholder(inputElement);
}

export function updateSearchPrefixState(inputVal: string): void {
	const inputElement = document.getElementById('search-input') as HTMLInputElement | null;
	if (!inputElement) return;

	const matchedPrefix = getMatchedPrefix(inputVal);
	if (matchedPrefix) {
		inputElement.classList.add('has-prefix');
		inputElement.placeholder = `Search ${PREFIX_DESCRIPTIONS[matchedPrefix]}...`;
	} else {
		inputElement.classList.remove('has-prefix');
		applyDefaultPlaceholder(inputElement);
	}
}

export function clearSearchInput(inputElement: HTMLInputElement): void {
	inputElement.value = '';
	inputElement.focus();
	updateSearchPrefixState('');
}

export function handleSearch(query: string): void {
	const trimmedQuery = query.trim();
	if (!trimmedQuery) return;

	const matchedPrefix = getMatchedPrefix(trimmedQuery);
	if (matchedPrefix) {
		const searchQuery = trimmedQuery.substring(matchedPrefix.length);
		const targetBase = matchedPrefix === 's/' ? getSavedSearchEngine() : SEARCH_PREFIXES[matchedPrefix];
		window.location.href = `${targetBase}${encodeURIComponent(searchQuery)}`;
		return;
	}

	window.location.href = `${getSavedSearchEngine()}${encodeURIComponent(trimmedQuery)}`;
}
