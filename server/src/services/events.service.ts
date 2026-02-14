import { EventsRepository } from "./../repositories/events.repository";
import type { InsertEvent, UpdateEvent } from "../db/schema";

export const EventsService = () => {
	const eventsRepository = EventsRepository();

	const addEvent = async (data: InsertEvent) => {
		return await eventsRepository.createEvent(data);
	};

	const updateEvent = async (id: string, data: UpdateEvent) => {
		return await eventsRepository.updateEvent(id, data);
	};

	const deleteEvent = async (id: string) => {
		await eventsRepository.deleteEvent(id);
	};

	const getEventsByDate = async (data: Date) => {
		return await eventsRepository.getEventsByDate(data);
	};

	return {
		addEvent,
		updateEvent,
		deleteEvent,
		getEventsByDate,
	};
};
