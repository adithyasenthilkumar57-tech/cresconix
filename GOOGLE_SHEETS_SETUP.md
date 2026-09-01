# Google Sheets Setup — CRESCONIX Contact Form

Follow these steps to connect your contact form to Google Sheets. Takes ~2–3 minutes.

---

## Step 1: Create a Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a **New Spreadsheet**
2. Name it: **CRESCONIX — Leads**
3. In **Row 1**, add these exact headers in cells A1 through F1:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Timestamp | Name | Email | Phone | Business Type | Message |

---

## Step 2: Open Apps Script

1. In your Google Sheet, click **Extensions → Apps Script**
2. Delete all existing code in the editor
3. Paste this entire script:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.name        || "",
      data.email       || "",
      data.phone       || "",
      data.businessType || "",
      data.message     || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function — run this manually to confirm sheet access works
function testAccess() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow(["TEST", "Test User", "test@test.com", "", "Test Business", "Test message"]);
  Logger.log("Row added successfully!");
}
```

4. Click **Save** (Ctrl+S / Cmd+S)

---

## Step 3: Deploy as Web App

1. Click **Deploy → New Deployment**
2. Click the ⚙️ gear icon next to "Select type" → choose **Web app**
3. Set these settings:
   - **Description**: CRESCONIX Contact Form
   - **Execute as**: Me (your Google account)
   - **Who has access**: **Anyone** ← This is important!
4. Click **Deploy**
5. When prompted, click **Authorize access** and allow all permissions
6. **Copy the Web App URL** — it looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```

---

## Step 4: Add the URL to your website

Open this file:
```
cresconix/components/Contact.tsx
```

Find this line near the top (around line 10):
```javascript
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```

Replace `YOUR_SCRIPT_ID` with your actual script ID from the URL, so it looks like:
```javascript
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbXXXXXXXX/exec";
```

---

## Step 5: Add your Calendly link

In the same `Contact.tsx` file, find:
```javascript
const CALENDLY_URL = "https://calendly.com/cresconix";
```

Replace `cresconix` with your actual Calendly username:
```javascript
const CALENDLY_URL = "https://calendly.com/YOUR_USERNAME";
```

---

## Step 6: Test it

1. Save the file and run `npm run dev`
2. Fill out your contact form on the website and submit
3. Check your Google Sheet — you should see the new row appear within a few seconds ✓

---

## Troubleshooting

**Submissions not appearing?**
- Make sure "Who has access" is set to **Anyone** (not "Anyone with Google account")
- Re-deploy after any script changes (Deploy → Manage deployments → Edit → Deploy)

**Want email notifications?**
- In Apps Script, go to Triggers (clock icon)  
- Add trigger: `doPost` → On spreadsheet change → Email notifications

---

> ✅ Once connected, every form submission will instantly appear as a new row in your Google Sheet with timestamp, name, email, phone, business type, and message.
