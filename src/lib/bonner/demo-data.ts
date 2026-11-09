import { addDays, format } from "date-fns";
import type { BonnerEvent, Scholar, Task } from "./types";

export const SCHOLARS: Scholar[] = [
  { id: "s1", name: "Amara Johnson", classYear: "2027", initials: "AJ" },
  { id: "s2", name: "Zoe Williams", classYear: "2026", initials: "ZW" },
  { id: "s3", name: "Imani Brooks", classYear: "2028", initials: "IB" },
  { id: "s4", name: "Nia Thompson", classYear: "2027", initials: "NT" },
  { id: "s5", name: "Kendall Harris", classYear: "2029", initials: "KH" },
  { id: "s6", name: "Jada Carter", classYear: "2026", initials: "JC" },
];

const d = (offset: number) => format(addDays(new Date(), offset), "yyyy-MM-dd");

export function buildDemoTasks(): Task[] {
  return [
    { id: "t1", title: "Design Summit flyer", description: "Create a flyer for the Fall Bonner Summit.", instructions: "Use Spelman blue and gold. Include date, time, and RSVP QR code. Export as PNG.", assignerId: "s2", assigneeId: "s1", dateAssigned: d(-3), deadline: d(2), proofType: "picture", status: "Pending Acceptance" },
    { id: "t2", title: "Confirm food bank volunteer list", description: "Finalize who is attending Saturday's Atlanta Community Food Bank shift.", instructions: "Message each scholar, then share the final list in a Google Sheet link.", assignerId: "s4", assigneeId: "s1", dateAssigned: d(-6), deadline: d(-1), proofType: "link", status: "In Progress" },
    { id: "t3", title: "Write reflection prompt for class", description: "Draft 3 reflection questions for next Bonner class meeting.", instructions: "Questions should connect service to civic engagement. Upload as a doc.", assignerId: "s6", assigneeId: "s1", dateAssigned: d(-2), deadline: d(6), proofType: "file", status: "Accepted" },
    { id: "t4", title: "Book room for team meeting", description: "Reserve a room in the Manley College Center.", instructions: "Use the campus reservation portal and share the confirmation link.", assignerId: "s1", assigneeId: "s3", dateAssigned: d(-4), deadline: d(1), proofType: "link", status: "Submitted for Review", proof: { type: "link", value: "https://example.com/reservation/4821", submittedAt: d(-1), note: "Room 214 booked 6–7pm." } },
    { id: "t5", title: "Collect service hour logs", description: "Gather October service hour logs from first-years.", instructions: "Compile into one PDF and upload.", assignerId: "s1", assigneeId: "s5", dateAssigned: d(-1), deadline: d(4), proofType: "file", status: "Pending Acceptance" },
    { id: "t6", title: "Photograph tutoring session", description: "Take photos at the West End tutoring program for our newsletter.", instructions: "Get consent first. Submit 2–3 best photos.", assignerId: "s1", assigneeId: "s2", dateAssigned: d(-10), deadline: d(-5), proofType: "picture", status: "Completed", proof: { type: "picture", value: "", fileName: "tutoring.jpg", submittedAt: d(-6) } },
    { id: "t7", title: "Update partner contact sheet", description: "Refresh contacts for our community partners.", instructions: "Verify phone numbers and emails; share the sheet link.", assignerId: "s3", assigneeId: "s1", dateAssigned: d(-12), deadline: d(-7), proofType: "link", status: "Completed", proof: { type: "link", value: "https://example.com/sheet", submittedAt: d(-8) } },
    { id: "t8", title: "Draft newsletter intro", description: "Write the opening paragraph for the November newsletter.", instructions: "Keep it under 150 words.", assignerId: "s1", assigneeId: "s4", dateAssigned: d(-2), deadline: d(-1), proofType: "file", status: "Accepted" },
  ];
}

export function buildDemoEvents(): BonnerEvent[] {
  return [
    { id: "e1", title: "Bonner Class Meeting", description: "Weekly class: service & social justice.", category: "Bonner Class Meeting", date: d(1), startTime: "17:00", endTime: "18:15", location: "Giles Hall 105", creatorId: "s6" },
    { id: "e2", title: "Food Bank Volunteer Shift", description: "Sorting and packing at Atlanta Community Food Bank.", category: "Community Service", date: d(3), startTime: "09:00", endTime: "12:00", location: "ACFB, 3400 N Desert Dr", creatorId: "s4" },
    { id: "e3", title: "Fall Bonner Summit", description: "Statewide gathering of Bonner programs.", category: "Summit", date: d(9), startTime: "10:00", endTime: "15:00", location: "Sisters Chapel", creatorId: "s2" },
    { id: "e4", title: "October Service Hours Due", description: "Submit all hours in the tracker.", category: "Service Hour Deadline", date: d(5), startTime: "23:00", endTime: "23:59", location: "Online", creatorId: "s1" },
    { id: "e5", title: "Leadership Team Meeting", description: "Plan the spring service project.", category: "Team Meeting", date: d(2), startTime: "18:00", endTime: "19:00", location: "Manley College Center 214", creatorId: "s1" },
    { id: "e6", title: "Tutoring at West End", description: "After-school reading tutoring.", category: "Community Service", date: d(8), startTime: "15:30", endTime: "17:30", location: "West End Library", creatorId: "s3" },
    { id: "e7", title: "Bonner Class Meeting", description: "Guest speaker from Hands On Atlanta.", category: "Bonner Class Meeting", date: d(8), startTime: "17:00", endTime: "18:15", location: "Giles Hall 105", creatorId: "s6" },
    { id: "e8", title: "Bonner Game Night", description: "Community-building social.", category: "Other", date: d(12), startTime: "19:00", endTime: "21:00", location: "Bonner Office", creatorId: "s5" },
  ];
}
