import {
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

export const events = pgTable("events", {
	id: uuid("id")
		.primaryKey()
		.default(sql`gen_random_uuid()`),
	title: text("title").notNull(),
	start_time: timestamp("start_time").notNull(),
	end_time: timestamp("end_time").notNull(),
	created_at: timestamp("created_at").defaultNow(),
	updated_at: timestamp("updated_at").defaultNow(),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = Omit<Event, "id" | "created_at" | "updated_at">;
export type UpdateEvent = Partial<InsertEvent>;