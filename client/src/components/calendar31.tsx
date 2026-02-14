import { useState, useEffect } from "react";
import { formatDateRange } from "little-date";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EventsService } from "@/services/events.service";
import type { Event } from "@/services/events.service";

export function Calendar31() {
	const [date, setDate] = useState<Date | undefined>(undefined);
	const [events, setEvents] = useState<Event[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [newTitle, setNewTitle] = useState("");
	const [newFromTime, setNewFromTime] = useState(""); // HH:mm
	const [newToTime, setNewToTime] = useState(""); // HH:mm

	const { getEventsByDate, addEvent } = EventsService();

	const toLocalDateTimeString = (d: Date) => {
		const pad = (n: number) => String(n).padStart(2, "0");
		return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
			d.getHours(),
		)}:${pad(d.getMinutes())}:00`;
	};

	const toLocalDateString = (d: Date) => {
		const pad = (n: number) => String(n).padStart(2, "0");
		return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
	};

	const loadEvents = async (selectedDate: Date) => {
		try {
			setLoading(true);
			setError(null);
			const dateParam = toLocalDateString(selectedDate);
			const data = await getEventsByDate(dateParam);
			setEvents(data);
		} catch (err: unknown) {
			const message =
				err instanceof Error ? err.message : "Failed to load events";
			setError(message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (date) loadEvents(date);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [date]);

	const buildDateTimeFromSelectedDay = (time: string) => {
		if (!date) return null;

		const [hours, minutes] = time.split(":").map(Number);
		const dt = new Date(date);
		dt.setHours(hours, minutes, 0, 0);
		return dt;
	};

	const handleAddEvent = async () => {
		if (!newTitle || !newFromTime || !newToTime || !date) return;

		try {
			const from = buildDateTimeFromSelectedDay(newFromTime);
			const to = buildDateTimeFromSelectedDay(newToTime);

			if (!from || !to) return;

			const payload = {
				title: newTitle,
				start_time: toLocalDateTimeString(from),
				end_time: toLocalDateTimeString(to),
			};

			const newEvent = await addEvent(payload);
			setEvents((prev) => [...prev, newEvent]);

			setIsModalOpen(false);
			setNewTitle("");
			setNewFromTime("");
			setNewToTime("");
		} catch (err: unknown) {
			const message =
				err instanceof Error ? err.message : "Failed to add event";
			alert(message);
		}
	};

	return (
		<>
			<Card className="w-fit py-4">
				<CardContent className="px-4">
					<Calendar
						mode="single"
						selected={date}
						onSelect={(d) => setDate(d ?? undefined)}
						className="bg-transparent p-0"
						required
					/>
				</CardContent>

				<CardFooter className="flex flex-col items-start gap-3 border-t px-4 pt-4!">
					<div className="flex w-full items-center justify-between px-1">
						<div className="text-sm font-medium">
							{date
								? date.toLocaleDateString("en-US", {
										day: "numeric",
										month: "long",
										year: "numeric",
									})
								: "Select a date"}
						</div>

						<Button
							variant="ghost"
							size="icon"
							className="size-6"
							onClick={() => setIsModalOpen(true)}
							title="Add Event"
							disabled={!date}
						>
							<PlusIcon />
							<span className="sr-only">Add Event</span>
						</Button>
					</div>

					<div className="flex w-full flex-col gap-2 max-h-60 overflow-y-auto pr-1">
						{loading && (
							<div className="text-sm text-muted-foreground">Loading...</div>
						)}
						{error && <div className="text-sm text-destructive">{error}</div>}
						{!loading && !error && events.length === 0 && (
							<div className="text-sm text-muted-foreground">No events</div>
						)}

						{!loading &&
							!error &&
							events.map((event) => (
								<div
									key={event.id}
									className="bg-muted after:bg-primary/70 relative rounded-md p-2 pl-6 text-sm after:absolute after:inset-y-2 after:left-2 after:w-1 after:rounded-full"
								>
									<div className="font-medium">{event.title}</div>
									<div className="text-muted-foreground text-xs">
										{formatDateRange(
											new Date(event.start_time),
											new Date(event.end_time),
										)}
									</div>
								</div>
							))}
					</div>
				</CardFooter>
			</Card>

			{isModalOpen && (
				<Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
					<DialogContent className="sm:max-w-[425px]">
						<DialogHeader>
							<DialogTitle>Add New Event</DialogTitle>
						</DialogHeader>

						<div className="flex flex-col gap-4">
							<div className="flex flex-col">
								<Label>Title</Label>
								<Input
									value={newTitle}
									onChange={(e) => setNewTitle(e.target.value)}
									placeholder="Event title"
								/>
							</div>

							<div className="flex flex-col">
								<Label>From (time)</Label>
								<Input
									type="time"
									value={newFromTime}
									onChange={(e) => setNewFromTime(e.target.value)}
								/>
							</div>

							<div className="flex flex-col">
								<Label>To (time)</Label>
								<Input
									type="time"
									value={newToTime}
									onChange={(e) => setNewToTime(e.target.value)}
								/>
							</div>

							<div className="flex justify-end gap-2 pt-2">
								<Button variant="outline" onClick={() => setIsModalOpen(false)}>
									Cancel
								</Button>
								<Button onClick={handleAddEvent}>Add Event</Button>
							</div>
						</div>
					</DialogContent>
				</Dialog>
			)}
		</>
	);
}
