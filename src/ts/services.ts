interface ServiceItem {
	name: string;
	url: string;
	icon: IconKey;
}

interface ServiceSection {
	title: string;
	columns: 2 | 3;
	fullWidth: boolean;
	services: ServiceItem[];
}

const ICONS = {
	server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
	cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
	activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
	gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
	terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
	shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
	bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
	play: '<polygon points="5 3 19 12 5 21 5 3"/>',
	headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
	image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
	bookmark: '<path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
	fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
	scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
	book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
	table: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
	download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
	zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
	search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><circle cx="11" cy="11" r="3"/>',
	tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/>',
	sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
	film: '<rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/>',
	workflow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h4a2 2 0 0 1 2 2v7"/>',
	folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
	refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
	wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
	lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
	edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
	message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
	brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>',
	bot: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/>',
	globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
	layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
	mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>'
} as const;

type IconKey = keyof typeof ICONS;

const CORE_SERVICES: ServiceItem[] = [
	{ name: 'TrueNAS Core', url: 'http://192.168.1.10', icon: 'server' },
	{ name: 'Proxmox VE', url: 'https://192.168.1.20:8006', icon: 'cpu' },
	{ name: 'Beszel Hub', url: 'http://192.168.1.21:8090', icon: 'activity' },
	{ name: 'Speedtest Tracker', url: 'http://192.168.1.21:3253', icon: 'gauge' },
	{ name: 'Shell In A Box', url: 'http://192.168.1.21:4200', icon: 'terminal' },
	{ name: 'Tailscale', url: 'https://console.tailscale.com/admin/machines', icon: 'shield' },
];

const SERVICE_SECTIONS: ServiceSection[] = [
	{
		title: '~/media & productivity',
		columns: 3,
		fullWidth: true,
		services: [
			{ name: 'Jellyfin', url: 'http://192.168.1.17:8096', icon: 'play' },
			{ name: 'Navidrome', url: 'http://192.168.1.23:4533', icon: 'headphones' },
			{ name: 'Immich', url: 'http://192.168.1.24:2283', icon: 'image' },
			{ name: 'Readeck', url: 'http://192.168.1.26:8000', icon: 'bookmark' },
			{ name: 'Stirling-PDF', url: 'http://192.168.1.26:8082', icon: 'fileText' },
			{ name: 'Docling OCR', url: 'http://192.168.1.26:8083', icon: 'scan' },
			{ name: 'Calibre-Web', url: 'http://192.168.1.26:8085', icon: 'book' },
			{ name: 'Grist', url: 'http://192.168.1.26:8484', icon: 'table' }
		]
	},
	{
		title: '~/arrstack',
		columns: 3,
		fullWidth: true,
		services: [
			{ name: 'Transmission', url: 'http://192.168.1.13:9091', icon: 'download' },
			{ name: 'Aria2', url: 'http://192.168.1.15', icon: 'zap' },
			{ name: 'Prowlarr', url: 'http://192.168.1.18:9696', icon: 'search' },
			{ name: 'Sonarr', url: 'http://192.168.1.25:8989', icon: 'tv' },
			{ name: 'Seerr', url: 'http://192.168.1.25:5055', icon: 'sparkles' },
			{ name: 'MeTube', url: 'http://192.168.1.25:8081', icon: 'film' }
		]
	},
	{
		title: '~/utilities',
		columns: 2,
		fullWidth: false,
		services: [
			{ name: 'n8n', url: 'http://192.168.1.27:5678', icon: 'workflow' },
			{ name: 'Syncthing', url: 'http://192.168.1.27:8384', icon: 'refresh' },
			{ name: 'IT-Tools', url: 'http://192.168.1.27:8087', icon: 'wrench' },
			{ name: 'CyberChef', url: 'http://192.168.1.27:8001', icon: 'lock' },
			{ name: 'HedgeDoc', url: 'http://192.168.1.27:3004', icon: 'edit' }
		]
	},
	{
		title: '~/ai',
		columns: 2,
		fullWidth: false,
		services: [
			{ name: 'LibreChat', url: 'http://192.168.1.28:3080', icon: 'message' },
			{ name: 'AnythingLLM', url: 'http://192.168.1.28:3001', icon: 'brain' },
			{ name: 'SearXNG', url: 'http://192.168.1.28:8888', icon: 'globe' },
			{ name: 'LiteLLM', url: 'http://192.168.1.28:4000', icon: 'layers' },
		]
	}
];

function createSvgIcon(icon: IconKey, size: number): SVGSVGElement {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('width', String(size));
	svg.setAttribute('height', String(size));
	svg.setAttribute('fill', 'none');
	svg.setAttribute('stroke', 'currentColor');
	svg.setAttribute('stroke-width', '2');
	svg.setAttribute('stroke-linecap', 'round');
	svg.setAttribute('stroke-linejoin', 'round');
	svg.setAttribute('aria-hidden', 'true');
	svg.innerHTML = ICONS[icon];
	return svg;
}

function createServiceAnchor(service: ServiceItem, classes: string, iconSize: number, showLabel: boolean): HTMLAnchorElement {
	const anchor = document.createElement('a');
	anchor.href = service.url;
	anchor.className = `service-link ${classes}`;
	anchor.dataset.url = service.url;
	anchor.title = `${service.name} (${service.url.replace(/^https?:\/\//, '')})`;

	if (showLabel) {
		const iconWrap = document.createElement('span');
		iconWrap.className = 'service-icon flex-center';
		iconWrap.appendChild(createSvgIcon(service.icon, iconSize));

		const label = document.createElement('span');
		label.className = 'service-name';
		label.textContent = service.name;

		anchor.append(iconWrap, label);
	} else {
		anchor.appendChild(createSvgIcon(service.icon, iconSize));
	}

	return anchor;
}

export function renderServicesDashboard(): void {
	const sectionsRoot = document.getElementById('services-sections');
	const coreRoot = document.getElementById('core-services');

	if (sectionsRoot) {
		sectionsRoot.replaceChildren(
			...SERVICE_SECTIONS.map((section) => {
				const wrapper = document.createElement('div');
				wrapper.className = section.fullWidth
					? 'service-section flex-col section-full'
					: 'service-section flex-col';

				const title = document.createElement('h2');
				title.className = 'section-title';
				title.textContent = section.title;

				const grid = document.createElement('div');
				grid.className = `grid cols-${section.columns}`;
				grid.append(
					...section.services.map((service) =>
						createServiceAnchor(service, 'service-card surface-overlay radius-pill flex-row', 20, true)
					)
				);

				wrapper.append(title, grid);
				return wrapper;
			})
		);
	}

	if (coreRoot) {
		coreRoot.replaceChildren(
			...CORE_SERVICES.map((service) =>
				createServiceAnchor(service, 'core-link flex-center', 20, false)
			)
		);
	}
}

export async function checkLocalServices(): Promise<void> {
	const serviceLinks = document.querySelectorAll<HTMLAnchorElement>('.service-link[data-url]');

	await Promise.all(
		Array.from(serviceLinks).map(async (link) => {
			const url = link.dataset.url;
			if (!url) return;

			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), 2000);

			try {
				await fetch(url, { mode: 'no-cors', signal: controller.signal });
				link.classList.remove('is-offline');
				link.classList.add('is-online');
			} catch {
				link.classList.remove('is-online');
				link.classList.add('is-offline');
			} finally {
				clearTimeout(timeoutId);
			}
		})
	);
}
