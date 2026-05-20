# Hotel Rate Monitor — Setup Guide

Tracks hotel rates across Expedia/Hotels.com, Booking.com, and direct hotel sites.
Sends Telegram alerts when any rate drops 15%+. Logs everything to Google Sheets.

**Stack:** Make.com · RapidAPI (Hotels4 + Booking.com) · Telegram Bot · Google Sheets

---

## Prerequisites

| What | Where to get it | Cost |
|------|-----------------|------|
| Make.com account | make.com | Free tier (1,000 ops/month) |
| RapidAPI account | rapidapi.com | Free — subscribe to Hotels4 + Booking.com APIs |
| Telegram Bot Token | @BotFather on Telegram | Free |
| Google account | google.com | Free |

---

## Step 1 — Set Up Google Sheets

1. Create a new Google Sheet
2. Rename Tab 1 to `Hotels_Config` and Tab 2 to `Rate_Log`
3. Add headers exactly as specified in `google-sheets-setup.md`
4. Fill in rows 2–4 with your 3 destinations — **Malaga, Granada, and Córdoba** (pre-filled example IDs and direct URLs are in `google-sheets-setup.md`; verify them using the ID lookup steps in that file)
5. **Copy the Spreadsheet ID** from the URL:
   `https://docs.google.com/spreadsheets/d/THIS_IS_YOUR_ID/edit`

---

## Step 2 — Set Up Telegram Bot

1. Open Telegram → search for **@BotFather**
2. Send `/newbot` and follow prompts to create a bot
3. Copy the **Bot Token** (format: `123456789:ABCdef...`)
4. Start a chat with your new bot (send it any message)
5. Get your **Chat ID**:
   - Visit: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   - Look for `"chat":{"id":YOUR_CHAT_ID}` in the response
   - Copy that number (your personal chat ID is usually 9 digits)

---

## Step 3 — Set Up RapidAPI

1. Sign up at [rapidapi.com](https://rapidapi.com)
2. Subscribe to these two APIs (both have free tiers):
   - **Hotels4** by Tipsters → search "Hotels4" on RapidAPI
   - **Booking.com** by Tipsters → search "booking-com" on RapidAPI
3. Copy your **RapidAPI Key** from the dashboard (same key works for all APIs)
4. Look up your hotel Region IDs and Destination IDs using the instructions in `google-sheets-setup.md`

---

## Step 4 — Import the Make.com Blueprint

1. Log in to [make.com](https://make.com)
2. Click **Scenarios** → **Create a new scenario**
3. Click the **three-dot menu (⋮)** → **Import Blueprint**
4. Upload `hotel-rate-monitor-make-blueprint.json` from this repo
5. The scenario will load with 11 modules across 2 routes

---

## Step 5 — Wire Up Connections

After importing, Make.com will show broken connections. Fix each one:

### Google Sheets (Modules 1, 6, 10, 11)
- Click any Google Sheets module → **Add** next to the connection field
- Sign in with your Google account → grant access
- Update the `spreadsheetId` field to your copied ID from Step 1
- Use the same connection for all 4 Google Sheets modules

### Telegram Bot (Module 9)
- Click Module 9 → **Add** next to the connection field
- Enter your **Bot Token** from Step 2
- Enter your **Chat ID** in the `chat_id` field

### RapidAPI Key (Modules 3, 4, 5)
- Click each HTTP module
- In the `X-RapidAPI-Key` header value, replace `YOUR_RAPIDAPI_KEY` with your key from Step 3

---

## Step 6 — Set Schedule

1. Click the **clock icon** in the scenario (top-left area)
2. Set interval: **Every 6 hours** (or 12 hours for lighter API usage)
3. Set start time to an off-peak hour (e.g., 06:00)

---

## Step 7 — First Test Run

1. Click **Run once** to trigger manually
2. Watch the execution flow — each module lights up green when it succeeds
3. Check your Rate_Log tab in Google Sheets — 3 new rows should appear (one per hotel)
4. If any rate source is down, the row still logs with `0` values and `Run_Status: API_ERROR`

> **Note on first run:** Since there are no previous rates yet, `Prev_Expedia_Rate` and `Prev_Booking_Rate` will be `0`, so no alert will fire. Alerts start firing from the **second run** onwards when drops can be calculated.

---

## How It Works (Flow)

```
[Schedule] every 6 hours
    │
    ▼
[Module 1] Read Hotels_Config tab → get all 3 hotel rows
    │
    ▼
[Module 2] Iterator → processes one hotel at a time
    │
    ├──▶ [Module 3] RapidAPI Hotels4 → Expedia/Hotels.com rate
    ├──▶ [Module 4] RapidAPI Booking.com → Booking.com rate
    ├──▶ [Module 5] HTTP GET → Direct hotel website
    └──▶ [Module 6] Google Sheets → fetch previous rates from Rate_Log
    │
    ▼
[Module 7] Calculate % drops for each source
    │
    ▼
[Module 8] Router
    │
    ├── Route A (drop ≥ 15%) ──▶ [Module 9] Telegram alert
    │                        ──▶ [Module 10] Log to Sheets (Alert_Sent: YES)
    │
    └── Route B (drop < 15%) ──▶ [Module 11] Log to Sheets (Alert_Sent: NO)
```

---

## Telegram Alert Format

When a 15%+ drop is detected, you'll get a message like this:

```
🚨 HOTEL RATE ALERT

🏨 Grand Hyatt Paris — Paris, France
📅 2026-07-15 → 2026-07-18

✈️ Expedia/Hotels.com
Prev: EUR 320.00
Now:  EUR 249.00
Drop: ▼ 22.2%

🔵 Booking.com
Prev: EUR 298.00
Now:  EUR 245.00
Drop: ▼ 17.8%
```

---

## Direct Hotel Website (Module 5)

Module 5 fetches the direct hotel URL from your config. The current blueprint retrieves the raw HTML. To extract the actual price:

1. Visit your hotel's direct booking page in Chrome
2. Right-click the price → **Inspect**
3. Find the CSS selector for the price element (e.g., `.room-rate .price`)
4. In Make.com, add a **Tools > Parse HTML** module after Module 5
5. Use the CSS selector to extract the number, then connect it into Module 7's mapper

This step is optional — the automation works fully with just Expedia + Booking.com data.

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Module 3 returns empty rate | Check the Hotels4 region ID in column F of Hotels_Config |
| Module 4 returns empty rate | Check the Booking.com dest_id in column G; ensure it's negative for cities |
| No Telegram message | Verify the bot token and chat ID; make sure you started a chat with the bot |
| Google Sheets write fails | Check that the connection has write access; re-authorize if needed |
| Rate_Log fills with zeros | API rate limit hit — add a 5-second sleep module between the hotel batches |
| "Invalid spreadsheet ID" | Double-check you copied the full ID from the Google Sheets URL |

---

## API Rate Limits (Free Tiers)

| API | Free Limit | Notes |
|-----|-----------|-------|
| Hotels4 (RapidAPI) | 100 requests/month | Running every 6h = 3 hotels × 4/day × 30 days = 360/month → upgrade to Basic ($10/mo) |
| Booking.com (RapidAPI) | 100 requests/month | Same math → upgrade to Basic ($10/mo) |
| Make.com | 1,000 operations/month | 3 hotels × ~4 modules × 4 runs/day × 30 days ≈ 1,440 → upgrade to Core ($9/mo) |

**Recommended**: Set schedule to every 12 hours to stay within free tiers for all 3 services.

---

## Cost Summary (minimal paid plan)

| Service | Plan | Cost/month |
|---------|------|-----------|
| Make.com Core | 10,000 ops | $9 |
| RapidAPI Hotels4 Basic | 1,000 req | $10 |
| RapidAPI Booking.com Basic | 1,000 req | $10 |
| **Total** | | **~$29/month** |
