# Tracky — Backend API Endpoints

All frontend service calls are centralized in:
- [`client/src/dashboard/services/apiEndpoints.js`](../client/src/dashboard/services/apiEndpoints.js)
- [`client/src/dashboard/services/schedulerApi.js`](../client/src/dashboard/services/schedulerApi.js)

Set `VITE_API_BASE_URL` in `client/.env` to connect to your live server:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

While unset, the app uses clean local fallbacks automatically.

---

## 1. AI Scheduler & Voice Endpoints

### `POST /ai/interpret`
Parses a user's **text** or **voice** instruction into a structured calendar action.

**Request**
```json
{
  "text": "Update January 2 as a review day.",
  "inputMode": "voice",
  "timezone": "Asia/Kolkata",
  "defaultYear": 2027
}
```

**Response (`200 OK`)**
```json
{
  "id": "ai-1798700000000",
  "raw": "Update January 2 as a review day.",
  "action": "update",
  "year": 2027,
  "monthIndex": 0,
  "day": 2,
  "dateKey": "2027-01-02",
  "readableDate": "January 2, 2027",
  "title": "Review Day",
  "time": "All day",
  "tone": "blue",
  "source": "ai",
  "matchedDate": true,
  "emotion": "happy",
  "reply": "Marked January 2 as Review Day."
}
```

---

### `POST /ai/emotion`
Detects mood, emotion, or explicit facial reaction commands (`wink`, `happy`, `angry`, `sad`, `surprised`, `love`, `curious`, `thinking`, `sleepy`, `proud`, `confused`, `calm`) for Snegithan's live face modulation.

**Request**
```json
{
  "text": "Be excited!",
  "inputMode": "text"
}
```

**Response (`200 OK`)**
```json
{
  "emotion": "excited",
  "label": "Excited",
  "reply": "Energy is high — let’s make it happen!",
  "isExplicitCommand": true
}
```

---

### `POST /ai/transcribe` *(Optional Server STT Fallback)*
Accepts recorded audio (`multipart/form-data`, field `audio`) for browsers without the Web Speech API.

**Response (`200 OK`)**
```json
{
  "text": "Update January 2 as a review day.",
  "confidence": 0.96
}
```

---

### `WS /ai/stream` *(Optional Real-Time State Stream)*
Streams live AI orb states (`thinking` → `routing` → `updated`) and assistant messages back to the client.

```json
{ "state": "routing", "target": "calendar", "dateKey": "2027-01-02" }
```

---

## 2. Boss's Calendar Endpoints

| Method | Path | Purpose | Query / Body |
| --- | --- | --- | --- |
| `GET` | `/calendar/events` | Fetch events | Optional `?year=2027&month=0` (0-indexed month) |
| `POST` | `/calendar/events` | Create an event | `{ dateKey, year, monthIndex, day, title, time, tone, source }` |
| `PATCH` | `/calendar/events/:id` | Update an event | Partial event object |
| `DELETE` | `/calendar/events/:id` | Delete one event | `204 No Content` or `{ deleted: true, id }` |
| `DELETE` | `/calendar/dates/:dateKey` | Clear all events on a day (`YYYY-MM-DD`) | `200 OK` `{ cleared: true, dateKey }` |

---

## 3. Scheduler History Endpoints

| Method | Path | Purpose | Payload |
| --- | --- | --- | --- |
| `GET` | `/scheduler/history` | List recent prompts | Returns `[{ id, prompt, dateLabel, inputMode, createdAt }]` |
| `POST` | `/scheduler/history` | Save executed prompt | `{ prompt, dateLabel, inputMode }` |

---

## 4. Workout Endpoints

| Method | Path | Purpose | Payload |
| --- | --- | --- | --- |
| `GET` | `/workout/routines` | Fetch routines & exercises | Returns `[{ id, label, focus, exercises }]` |
| `POST` | `/workout/exercises` | Add an exercise | `{ routineId, name, target }` |
| `PATCH` | `/workout/exercises/:id` | Toggle/update exercise | `{ done, name, target }` |
| `DELETE` | `/workout/exercises/:id` | Remove an exercise | `204 No Content` |
