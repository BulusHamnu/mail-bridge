# Mail Bridge

Mail Bridge is a personal email gateway built with Node.js, TypeScript, Express, Resend, MongoDB, and Redis.

I built it to support my personal website and custom-domain email addresses. When someone sends an email to an address such as `hello@mydomain.com`, Resend receives the email, but it does not automatically place it in my personal inbox. Mail Bridge receives the event from Resend and forwards the email to my actual personal email address.

It also handles contact form messages from my website.

## Features

- Receives `email.received` webhook events from Resend.

- Verifies incoming Resend webhooks before processing them.

- Forwards received emails to my personal administrator email address.

- Forwards email attachments along with the original message.

- Uses idempotency records to avoid forwarding the same email more than once.

- Accepts contact form submissions from my personal website.

- Sends contact form messages to my personal administrator email address.

- Sends an automatic confirmation email to the person who submitted the form.

- Processes email tasks in the background using Redis and BullMQ.

- Validates and cleans contact form data before it is processed.

- Applies rate limiting to the contact form endpoint.

## Main technologies

- **Node.js and TypeScript** — application runtime and language

- **Express** — HTTP API server

- **Resend** — email receiving, sending, and webhook events

- **MongoDB** — stores email-processing records

- **Redis and BullMQ** — handles background email jobs

- **Zod** — validates contact form data

- **Winston and Morgan** — application and HTTP logging

## Running the project

Install the project dependencies, configure the required service credentials, and make sure MongoDB and Redis are available.

Start the application using the project’s configured development or production command. The server and background worker are started from `src/server.ts`.

The API runs locally at:

```
http://localhost:3000
```

## API endpoints

### `GET /`

Returns a simple response confirming that the Mail Bridge API is running.

### `POST /api/contact`

Receives a contact form submission from my personal website.

Example request:

```json
{
  "name": "John Doe",
  "subject": "Inquiry about your services",
  "email": "john@example.com",
  "message": "Hello, I would like to get in touch with you."
}
```

The message is added to the background queue. The endpoint is rate-limited to help prevent repeated or excessive submissions.

### `POST /api/webhook/resend`

Receives webhook events from Resend.

This endpoint verifies Resend’s webhook signature and handles `email.received` events. It is used to trigger the forwarding of emails received through my custom-domain email addresses.

## Deployment

Mail Bridge is deployed on Render and is available at:

[https://mail-bridge-ue01.onrender.com](https://mail-bridge-ue01.onrender.com)

The Resend webhook is configured to send events to:

```
https://mail-bridge-ue01.onrender.com/api/webhook/resend
```
