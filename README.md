# Bonner Scholars Together

Build BonnerConnect – A Mobile App for Spelman College Bonner Scholars
Deployed app URL: https://bonner-scholars-together.onrender.com


I want to build a mobile-first application called BonnerConnect for Bonner Scholars at Spelman College.

1. Problem Statement

Bonner Scholars at Spelman College have several responsibilities, including weekly class meetings, community service hours, service-hour deadlines, Summit meetings, and tasks assigned during team meetings. However, information is spread across multiple platforms, making it difficult to stay organized and keep track of responsibilities.

BonnerConnect will bring important information into one central platform. The goal is to help scholars manage their responsibilities, communicate task assignments, share community service opportunities, and stay informed about upcoming events.

I am a Bonner Scholar myself, so I want this application to address a problem I have personally experienced.

2. Main Features to Build First

For the first version, focus ONLY on the Task Assignment and Shared Calendar features. Do not build account registration, email verification, or notifications yet.

Feature 1: Task Assignments

Create a task management system that allows Bonner Scholars to assign tasks to other scholars.

Each task should include:

Task title

Task description

Instructions explaining how to complete the task

Name of the scholar assigning the task

Name of the scholar receiving the task

Date assigned

Deadline

Proof of completion type (file upload, link, or picture)

Task status

Task statuses should include:

Pending Acceptance

Accepted

Declined

In Progress

Submitted for Review

Completed

Task Assignment Workflow:

A scholar clicks an "Assign Task" button.

They complete a form with the task details.

They select the scholar who should receive the assignment.

The assigned scholar can accept or decline the task.

If accepted, the task appears in their assigned tasks dashboard.

The scholar works on the task and submits the required proof of completion.

The person who assigned the task can review the submission and mark it completed.

Create separate sections for:

Tasks Assigned to Me

Tasks I Assigned

Completed Tasks

Include filters for task status and deadlines. Use clear visual indicators for overdue tasks and approaching deadlines.

For now, use sample Spelman Bonner Scholar names and demo data so I can test the functionality without requiring user accounts.

Feature 2: Shared Bonner Calendar

Create a shared calendar that allows scholars to add events that everyone using the application can view.

The calendar should support:

Monthly calendar view

Weekly calendar view

List of upcoming events

Ability to add new events

Ability to edit or delete events

Each event should include:

Event title

Event description

Event category

Date

Start time

End time

Location

Scholar who created the event

Include the following event categories:

Community Service

Bonner Class Meeting

Summit

Service Hour Deadline

Team Meeting

Other

Use different colors to distinguish event categories.

When a scholar creates an event, it should automatically appear on the shared calendar so other scholars can see it.

3. App Navigation

Create a simple mobile-friendly navigation system with these main sections:

Home Dashboard

Tasks

Calendar

Profile (placeholder for now)

The home dashboard should display:

Welcome message

Number of pending tasks

Number of completed tasks

Upcoming deadlines

Next upcoming Bonner events

Quick-action buttons for "Assign Task" and "Add Event"

4. Design and User Experience

I want the application to feel modern, clean, welcoming, and easy for college students to use.

Design preferences:

Mobile-first design that works on phones and desktops.

Use Spelman College-inspired colors, especially blue and white, with subtle gold accents.

Create a professional but student-friendly interface.

Use rounded cards, simple icons, and clear typography.

Keep navigation simple and intuitive.

Make important deadlines and task statuses easy to identify.

Avoid making the application look overly corporate or complicated.

5. Development Instructions

For this first version:

Build the task assignment and calendar functionality before anything else.

Use realistic sample data so I can test the application.

Make all buttons, forms, filters, and navigation functional.

Make sure newly created tasks and events appear in the appropriate sections.

Save demo data so it remains available when I refresh the application.

Do not require authentication yet.

Organize the code so authentication, email verification, and notifications can be added later.

Start by building the main dashboard, task management system, and shared calendar. Prioritize working functionality over decorative features.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/635a4e99-5772-52e9-9613-cec6096e1eab).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
