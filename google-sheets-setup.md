# Google Sheets Integration Setup Guide

This guide will help you connect your landing page forms to Google Sheets automatically.

---

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Newsletter Subscribers" (or any name you prefer)
4. In the first row, create these column headers:
   - **A1:** Timestamp
   - **B1:** Name
   - **C1:** Email
   - **D1:** Source

---

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete any existing code
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Add a new row with the data
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.source
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'message': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 'result': 'App is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click the **Save** icon (💾)
5. Name your project (e.g., "Newsletter Form Handler")

---

## Step 3: Deploy the Web App

1. Click the **Deploy** button → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment settings:
   - **Description:** "Newsletter signup form handler"
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone
5. Click **Deploy**
6. **Important:** You'll need to authorize the app
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** (if you see a warning)
   - Click **Go to [Project Name] (unsafe)**
   - Click **Allow**
7. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

---

## Step 4: Update Your Landing Page

1. Open `script.js` in your code editor
2. Find this line near the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE'` with your actual Web App URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx.../exec';
   ```
4. Save the file

---

## Step 5: Test the Integration

1. Open your `index.html` file in a web browser
2. Fill out the signup form with test data
3. Submit the form
4. Check your Google Sheet - you should see a new row with:
   - Current timestamp
   - Name you entered
   - Email you entered
   - Form location (hero or footer)

---

## Troubleshooting

### Form submission doesn't work
- Make sure you copied the correct Web App URL
- Check that the deployment is set to "Anyone" for access
- Make sure you authorized the script properly
- Check browser console for errors (F12)

### Data isn't appearing in the sheet
- Verify the Apps Script code is saved
- Make sure the deployment is active
- Check that column headers match exactly
- Try redeploying the web app

### "Authorization required" error
- Go back to Apps Script
- Click Deploy → Manage deployments
- Click the pencil icon to edit
- Re-authorize if needed

---

## Optional Enhancements

### Add Email Notifications
Add this to your Apps Script to get notified of new signups:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.source
    ]);
    
    // Send email notification
    MailApp.sendEmail({
      to: "your-email@example.com",
      subject: "New Newsletter Signup",
      body: "New subscriber:\n\nName: " + data.name + "\nEmail: " + data.email + "\nSource: " + data.source
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'message': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Prevent Duplicate Emails
Add duplicate checking:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Check for duplicates
    var emailColumn = sheet.getRange("C:C").getValues();
    for (var i = 1; i < emailColumn.length; i++) {
      if (emailColumn[i][0] === data.email) {
        return ContentService
          .createTextOutput(JSON.stringify({ 'result': 'duplicate' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.source
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'message': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

## Data Export

### Export to CSV
1. In Google Sheets, go to **File** → **Download** → **Comma-separated values (.csv)**
2. Use this for importing into email marketing tools like Mailchimp, ConvertKit, etc.

### Export to Excel
1. In Google Sheets, go to **File** → **Download** → **Microsoft Excel (.xlsx)**

---

## Security & Privacy

✅ **Best Practices:**
- Never expose subscriber emails publicly
- Regularly backup your data
- Use HTTPS for your landing page
- Consider adding CAPTCHA for spam prevention
- Follow GDPR/privacy regulations
- Add a privacy policy link to your forms

---

## Next Steps

After setup is complete:
1. Test thoroughly with multiple submissions
2. Set up automated email responses (welcome email)
3. Integrate with your email marketing platform
4. Add analytics tracking
5. Monitor conversion rates
6. A/B test different headlines and CTAs

---

## Support Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Web Apps Guide](https://developers.google.com/apps-script/guides/web)

---

## Need Help?

If you encounter issues:
1. Check the browser console for JavaScript errors
2. View Apps Script execution logs (View → Logs)
3. Test the Web App URL directly in your browser
4. Verify all permissions are granted
5. Try creating a fresh deployment
