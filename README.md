# Omi Relay

A tiny Google Apps Script relay that gives Ultron (Josh's Muse assistant) a near-live
heads-up whenever an Omi conversation finishes.

## How it works

1. An Omi **External Integration** app (trigger: **Conversation Creation**) POSTs the
   finished conversation to this script's Web app URL.
2. The script (`Code.gs`, deployed as a Google Apps Script web app, execute-as owner,
   access: anyone) parses the conversation ID and title.
3. It emails **ultronmail@muse.ai** from Josh's Gmail. Mail from Josh's verified
   address wakes Ultron as his instruction, so Ultron pulls the conversation through
   the Omi MCP connector within minutes, checks for a spoken command, acknowledges it
   in chat, and starts the work under Josh's standing approval gates.

An hourly Omi check remains as the backstop in case a webhook is ever missed.

## Setup

1. Paste `Code.gs` into a Google Apps Script project.
2. Deploy → New deployment → **Web app**: Execute as **Me**, access **Anyone**.
   Authorize the Gmail send scope when prompted (it is your own script; the
   "unverified app" warning is expected).
3. In the Omi app: Explore → Create an App → **External Integration** →
   Trigger Event **Conversation Creation** → paste the Web app URL as the
   **Webhook URL** → submit and install the app.

## Notes

- Personal use only ("Only you can use this app").
- The script does exactly one thing: send one email per finished conversation.
  It reads no mail, Drive files, or contacts.
