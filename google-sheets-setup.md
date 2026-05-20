# Google Sheets Setup

Create one Google Sheet with two tabs exactly as described below.

---

## Tab 1: `Hotels_Config`

This is the control panel. Edit it to change your hotels, dates, or destinations.

| Column | Header | Example | Notes |
|--------|--------|---------|-------|
| A | Hotel_ID | 1 | Just a row number (1, 2, 3) |
| B | Hotel_Name | Grand Hyatt Paris | Friendly name used in alerts |
| C | Destination | Paris, France | Human-readable destination |
| D | Check_In | 2026-07-15 | Format: YYYY-MM-DD |
| E | Check_Out | 2026-07-18 | Format: YYYY-MM-DD |
| F | Hotels_Region_ID | 2114 | Expedia/Hotels.com region ID (see lookup below) |
| G | Booking_Dest_ID | -1456928 | Booking.com destination ID (see lookup below) |
| H | Currency | EUR | 3-letter ISO code |
| I | Min_Price_Filter | 100 | Skip results below this price (avoids hostels skewing data) |
| J | Direct_URL | https://www.hyatt.com/... | Full URL to the hotel's own booking page |

### Row 1 must be the header row. Data starts at Row 2.

### Sample data — Malaga, Granada, Córdoba (Spain):
```
1 | Best Hotel Malaga   | Malaga, Spain   | 2026-07-15 | 2026-07-18 | 6064785  | -384345 | EUR | 60  | https://www.melia.com/en/hotels/spain/malaga
2 | Best Hotel Granada  | Granada, Spain  | 2026-07-20 | 2026-07-23 | 6050688  | -384336 | EUR | 60  | https://www.melia.com/en/hotels/spain/granada
3 | Best Hotel Cordoba  | Cordoba, Spain  | 2026-08-01 | 2026-08-05 | 6050445  | -383954 | EUR | 50  | https://www.melia.com/en/hotels/spain/cordoba
```

> **Verify IDs before activating the scenario** — IDs can shift. Use the lookup method below to confirm these values. Hotels4 region IDs and Booking.com dest_IDs are pre-filled as best estimates; replace the `Direct_URL` with the actual hotel booking page URL you want to monitor.

---

## Tab 2: `Rate_Log`

This is auto-populated by Make.com. Leave it empty except for the header row.

| Column | Header |
|--------|--------|
| A | Timestamp |
| B | Hotel_Name |
| C | Destination |
| D | Check_In |
| E | Check_Out |
| F | Currency |
| G | Expedia_Rate |
| H | Booking_Rate |
| I | Prev_Expedia_Rate |
| J | Prev_Booking_Rate |
| K | Expedia_Drop_Pct |
| L | Booking_Drop_Pct |
| M | Alert_Sent |
| N | Run_Status |

---

## How to Find Region/Destination IDs

### Hotels.com / Expedia Region ID (column F)
1. Go to [hotels4.p.rapidapi.com](https://rapidapi.com/tipsters/api/hotels4/) in RapidAPI
2. Use the `/locations/v3/search` endpoint
3. Query: `{ "q": "Paris", "locale": "en_US", "langid": 1033, "siteid": 300000001 }`
4. Look for the `gaiaId` in the response for your city — that's the region ID

### Booking.com Destination ID (column G)
1. In RapidAPI, use [booking-com.p.rapidapi.com](https://rapidapi.com/tipsters/api/booking-com/)
2. Use the `/v1/hotels/locations` endpoint
3. Query: `{ "name": "Paris", "locale": "en-gb" }`
4. Look for `dest_id` in the response — note: city IDs are negative numbers (e.g., `-1456928`)

---

## Recommended Google Sheets Formatting

- **Columns G, H, I, J** in Rate_Log: Format as Number with 2 decimal places
- **Columns K, L**: Format as Number with 1 decimal place
- **Freeze row 1** on both tabs
- Add **Conditional Formatting** on Rate_Log column M: highlight red when value = "YES"
- Add conditional formatting on columns K, L: highlight orange when value >= 15
