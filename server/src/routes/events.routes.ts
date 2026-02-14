import { Router } from "express";
import { EventsController } from "../controllers/events.controller";

const router = Router();
const eventsController = EventsController();

router.post("/events", eventsController.addEvent);
router.put("/events/:id", eventsController.updateEvent);
router.delete("/events/:id", eventsController.deleteEvent);
router.get("/events", eventsController.getEventsByDate);

export default router;