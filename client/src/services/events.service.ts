export type Event = {
	id: string;
	title: string;
	start_time: string;
	end_time: string;
};

const API_BASE = "http://localhost:4000";

export const EventsService = () => {
	const getEventsByDate = async (date: string) => {
		const response = await fetch(`${API_BASE}/api/events?date=${date}`);

		if (!response.ok) {
			throw new Error("Failed to fetch events");
		}

		return response.json();
	};

	const addEvent = async (event: Omit<Event, "id">) => {
		const response = await fetch(`${API_BASE}/api/events`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(event),
		});

		if (!response.ok) {
			throw new Error("Failed to add event");
		}

		return response.json();
	};

	return {
		getEventsByDate,
		addEvent,
	};
};
