# Newsletter Landing Page

A clean, mobile-first landing page for collecting email newsletter subscriptions with Google Sheets integration.

## 📋 Features

- ✅ Fully responsive, mobile-first design
- ✅ Two signup forms (hero and footer CTA)
- ✅ Google Sheets integration for automatic data collection
- ✅ Form validation and error handling
- ✅ Success modal with confirmation
- ✅ Clean, modern UI with smooth animations
- ✅ Accessible (WCAG AA compliant)
- ✅ No backend required - works with static hosting
- ✅ Fast loading and optimized performance

## 📁 Files Included

- **index.html** - Main landing page structure
- **styles.css** - All styling and responsive design
- **script.js** - Form handling and Google Sheets integration
- **landing-page-spec.md** - Complete specification document
- **google-sheets-setup.md** - Step-by-step setup instructions
- **README.md** - This file

## 🚀 Quick Start

### 1. Setup Google Sheets Integration

Follow the detailed instructions in `google-sheets-setup.md` to:
1. Create a Google Sheet for collecting data
2. Set up Google Apps Script
3. Deploy the web app
4. Get your Web App URL

### 2. Configure the Landing Page

1. Open `script.js`
2. Replace `YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE` with your actual Google Apps Script URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
   ```

### 3. Deploy

Upload all files to any static hosting service:
- **GitHub Pages** (free)
- **Netlify** (free)
- **Vercel** (free)
- **Any web hosting provider**

### 4. Test

1. Open your deployed landing page
2. Fill out and submit the form
3. Check your Google Sheet for the new entry

## 🎨 Customization

### Change Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4CAF50;        /* Main CTA button color */
    --primary-hover: #45a049;        /* Button hover color */
    --text-dark: #333333;            /* Heading text */
    --text-light: #666666;           /* Body text */
    --background-light: #F5F5F5;     /* Section backgrounds */
    --background-accent: #E8F5E9;    /* Trust section */
}
```

### Edit Copy

All text content is in `index.html`. Simply find and replace with your desired copy.

### Modify Layout

The design is built with CSS Grid and Flexbox, making it easy to adjust:
- Change section order in HTML
- Modify grid columns in `.benefits-grid`
- Adjust spacing with padding values

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on form inputs
- Keyboard navigation support
- Screen reader friendly
- Proper focus states
- High contrast ratios

## 📊 Analytics Integration

To track conversions, add Google Analytics to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

The form already tracks signup events when Google Analytics is present.

## 🔒 Privacy & Security

- No personal data stored in browser
- HTTPS recommended for deployment
- Forms use native browser validation
- No cookies required
- Google Sheets data is private by default

## 🐛 Troubleshooting

### Form doesn't submit
- Check console for errors (F12)
- Verify Google Apps Script URL is correct
- Ensure web app deployment is active

### Data not appearing in Google Sheets
- Check Apps Script authorization
- Verify deployment permissions set to "Anyone"
- Check spreadsheet column headers match

### Styling issues
- Clear browser cache
- Check CSS file is loading
- Verify file paths are correct

## 📄 License

Free to use for personal and commercial projects.

## 🙏 Support

For questions or issues:
1. Check `google-sheets-setup.md` for integration help
2. Review browser console for error messages
3. Test with different browsers

## 🎯 Next Steps

1. ✅ Set up Google Sheets integration
2. ✅ Customize colors and copy
3. ✅ Deploy to hosting service
4. ✅ Test all functionality
5. 📧 Set up automated welcome emails
6. 📊 Add analytics tracking
7. 🔄 A/B test different variations
8. 📱 Share and promote your newsletter!

---

Made with ❤️ for growing email lists
