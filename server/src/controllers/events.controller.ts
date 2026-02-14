import { EventsService } from "../services/events.service";
import type { Request, Response } from "express";

export const EventsController = () => {
	const eventsService = EventsService();

	const addEvent = async (req: Request, res: Response) => {
		try {
			const { title, start_time, end_time } = req.body;

			if (!title || !start_time || !end_time) {
				return res
					.status(400)
					.json({ error: "title, start_time and end_time required" });
			}

			const payload = {
				title,
				start_time: new Date(start_time),
				end_time: new Date(end_time),
			};

			const newEvent = await eventsService.addEvent(payload);
			res.status(201).json(newEvent);
		} catch (err: any) {
			res.status(400).json({ error: err.message });
		}
	};

	const updateEvent = async (req: Request, res: Response) => {
		try {
			const updatedEvent = await eventsService.updateEvent(
				String(req.params.id),
				req.body,
			);
			res.json(updatedEvent);
		} catch (err: any) {
			res.status(400).json({ error: err.message });
		}
	};

	const deleteEvent = async (req: Request, res: Response) => {
		try {
			await eventsService.deleteEvent(String(req.params.id));
			res.status(204).send();
		} catch (err: any) {
			res.status(400).json({ error: err.message });
		}
	};

	const getEventsByDate = async (req: Request, res: Response) => {
		try {
			const dateStr = req.query.date as string;
			if (!dateStr) {
				return res.status(400).json({ error: "date query param is required" });
			}

			const date = new Date(`${dateStr}T00:00:00`);
			const events = await eventsService.getEventsByDate(date);

			res.json(events);
		} catch (err: any) {
			res.status(400).json({ error: err.message });
		}
	};

	return {
		addEvent,
		updateEvent,
		deleteEvent,
		getEventsByDate,
	};
};
