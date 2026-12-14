import { browser } from '$app/environment';

const KEY = 'money-tracker-idr';

class Store {
	items = $state(browser ? JSON.parse(localStorage.getItem(KEY) ?? '[]') : []);

	#persist() {
		localStorage.setItem(KEY, JSON.stringify(this.items));
	}
	add(t) {
		this.items.push({ id: Date.now(), ...t });
		this.#persist();
	}
	remove(id) {
		this.items = this.items.filter((t) => t.id !== id);
		this.#persist();
	}
}

export const store = new Store();
