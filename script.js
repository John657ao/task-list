// Laundry Finder - Search and register shops
// Author: John M. J
const searchInput = document.getElementById('search');
const locateBtn = document.getElementById('locate-btn');
const shopList = document.getElementById('shops');
const status = document.getElementById('status');

// Default shop data
const defaultShops = [
	{id: 1, name: 'Quick Clean Laundry', city: 'New York', postcode: '10001', distanceKm: 0.6, pricePerKg: 2.5, rating: 4.6, services: 'Wash & Dry, Ironing, Express Service', owner: 'Maria Garcia'},
	{id: 2, name: 'Sparkle Wash', city: 'New York', postcode: '10002', distanceKm: 1.2, pricePerKg: 2.0, rating: 4.2, services: 'Wash & Dry, Stain Removal, Eco-Friendly Cleaning', owner: 'John Smith'},
	{id: 3, name: 'Pro Laundry Services', city: 'New York', postcode: '10003', distanceKm: 2.8, pricePerKg: 1.8, rating: 4.8, services: 'Commercial Laundry, Bulk Orders, Same-Day Delivery', owner: 'Ahmed Hassan'}
];

// Load shops from localStorage (newly registered) + defaults
function getAllShops() {
	const registeredShops = JSON.parse(localStorage.getItem('laundryShops') || '[]');
	return [...defaultShops, ...registeredShops];
}

function renderShops(list) {
	shopList.innerHTML = '';
	if (!list.length) {
		status.textContent = 'No shops found. Try a different search or register a new shop.';
		return;
	}
	status.textContent = '';
	list.forEach(shop => {
		const li = document.createElement('li');
		li.className = 'shop';
		li.innerHTML = `
		<div class="meta">
			<div class="name">${shop.name}</div>
			<div class="muted">Owner: ${shop.owner || 'N/A'} • ${shop.rating || 5.0} ★</div>
			<div class="muted">${shop.distanceKm || 0} km • ${shop.city || 'N/A'} ${shop.postcode || ''}</div>
			<div class="services" style="font-size: 13px; color: #666; margin-top: 4px;">${shop.services || 'Standard laundry'}</div>
		</div>
		<div class="price">$${(shop.pricePerKg || 2.0).toFixed(2)}/kg</div>
		`;
		shopList.appendChild(li);
	});
}

// Search by name, city, or postcode
searchInput.addEventListener('input', () => {
	const q = searchInput.value.trim().toLowerCase();
	const allShops = getAllShops();
	if (!q) {
		renderShops(allShops);
		return;
	}
	const filtered = allShops.filter(shop => 
		(shop.name && shop.name.toLowerCase().includes(q)) ||
		(shop.city && shop.city.toLowerCase().includes(q)) ||
		(shop.postcode && shop.postcode.toLowerCase().includes(q))
	);
	renderShops(filtered);
});

// Geolocation: show nearby shops
locateBtn.addEventListener('click', () => {
	if (!navigator.geolocation) {
		status.textContent = 'Geolocation is not supported on this device.';
		return;
	}
	status.textContent = 'Locating...';
	navigator.geolocation.getCurrentPosition((pos) => {
		const {latitude, longitude} = pos.coords;
		status.textContent = `📍 Located at ${latitude.toFixed(4)}, ${longitude.toFixed(4)} — showing nearby shops.`;
		const allShops = getAllShops();
		// Sort by distance (closest first)
		allShops.sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));
		renderShops(allShops);
	}, (err) => {
		status.textContent = 'Unable to get your location: ' + err.message;
	},
	{timeout: 10000}
	);
});

// Initial load
renderShops(getAllShops());
