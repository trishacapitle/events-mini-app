import { eq, and, gte, lte } from "drizzle-orm";
import { db } from "../db/db";

import { events, type InsertEvent, type UpdateEvent } from "../db/schema.js";

export const EventsRepository = () => {
	const createEvent = async (event: InsertEvent) => {
		const [createdEvent] = await db.insert(events).values(event).returning();
		return createdEvent;
	};

	const updateEvent = async (id: string, event: UpdateEvent) => {
		const [updatedEvent] = await db
			.update(events)
			.set(event)
			.where(eq(events.id, id))
			.returning();
		return updatedEvent;
	};

	const deleteEvent = async (id: string) => {
		await db.delete(events).where(eq(events.id, id));
	};

	const getEventsByDate = async (date: Date) => {
		const startOfDay = new Date(date);
		startOfDay.setHours(0, 0, 0, 0);
		const endOfDay = new Date(date);
		endOfDay.setHours(23, 59, 59, 999);

		return await db
			.select()
			.from(events)
			.where(
				and(gte(events.start_time, startOfDay), lte(events.end_time, endOfDay)),
			);
	};

	return {
		createEvent,
		updateEvent,
		deleteEvent,
		getEventsByDate,
	};
};
