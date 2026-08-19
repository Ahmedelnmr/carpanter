# 📊 Analytics & Tracking Setup Guide

## Google Analytics 4 (GA4) Setup

### Step 1: Create Google Analytics Account

1. Go to: https://analytics.google.com
2. Click "Start measuring"
3. Enter account name: "النجار المحترف - Carpenter Kuwait"
4. Configure settings (select all boxes for tracking)
5. Create property with name: "carpenter-kuwait.com"
6. Select your business type: Services or B2B
7. Business objectives: Select relevant (Lead generation, Sales, etc.)

### Step 2: Add GA4 Code to Website

Replace `YOUR_GA4_MEASUREMENT_ID` with your actual ID from Google Analytics.

```html
<!-- Add this before </head> tag in index.html -->
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G_YOUR_GA4_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G_YOUR_GA4_MEASUREMENT_ID', {
    'page_path': window.location.pathname,
    'language': 'ar',
    'country': 'KW'
  });
</script>
```

### Step 3: Set Up Conversion Tracking

#### Conversion 1: WhatsApp Click
```javascript
// Add to script.js
gtag('event', 'whatsapp_click', {
  'event_category': 'engagement',
  'event_label': 'whatsapp_button'
});
```

#### Conversion 2: Phone Call
```javascript
gtag('event', 'phone_call', {
  'event_category': 'engagement',
  'event_label': 'phone_number',
  'phone_number': '+965 55270209'
});
```

#### Conversion 3: Form Submission (Already in script.js)
Update the handleFormSubmit function to include:
```javascript
gtag('event', 'form_submission', {
  'event_category': 'lead',
  'event_label': 'contact_form',
  'service_type': service
});
```

#### Conversion 4: Scroll to Section
```javascript
function trackSectionView(sectionId) {
  gtag('event', 'section_view', {
    'event_category': 'engagement',
    'event_label': sectionId
  });
}
```

---

## Google Search Console Setup

### Step 1: Create Account

1. Go to: https://search.google.com/search-console
2. Click "Start now"
3. Sign in with Google account

### Step 2: Add Property

**Option A: Domain Verification (Recommended)**
1. Select "URL prefix" or "Domain"
2. Enter: carpenter-kuwait.online
3. Verify via DNS record (add TXT record to your domain)

**Option B: URL Prefix**
1. Enter: https://carpenter-kuwait.online
2. Verify via HTML file upload or meta tag

### Step 3: Submit Sitemap

1. Go to Sitemaps section
2. Add new sitemap: https://carpenter-kuwait.online/sitemap.xml
3. Monitor coverage and errors

### Step 4: Monitor Performance

Watch these metrics monthly:
- Total impressions
- Total clicks
- Average CTR
- Average position
- Top queries
- Top pages
- Device breakdown

---

## Google My Business Setup

### Step 1: Create Profile

1. Go to: https://google.com/business
2. Click "Create account"
3. Enter business name: "النجار المحترف"
4. Category: "Carpentry service" or "Furniture store"
5. Add address: منطقة الفيحاء، الكويت
6. Add phone: +965 55270209
7. Add website: https://carpenter-kuwait.online

### Step 2: Verify Business

- **Phone verification:** Receive call from Google
- **Postcard verification:** Receive physical mail (1-2 weeks)
- **Email verification:** Confirm email ownership

### Step 3: Optimize Profile

**Photos:**
- Add 15+ high-quality project photos
- Include before/after transformations
- Add interior and exterior shots
- Add team photos

**Business Information:**
- Opening hours: **24 ساعة يومياً - جميع أيام الأسبوع**
- Service areas: **جميع محافظات الكويت**
- Payment options
- Website link
- Phone number

**Posts:**
Create monthly posts:
- New services
- Special offers
- Project showcase
- Customer testimonials

### Step 4: Encourage Reviews

**Email Template:**
```
Subject: شارك تجربتك معنا على Google

السلام عليكم،

يسعدنا استقبالك في النجار المحترف!

إذا أعجبتك خدماتنا، نتمنى منك ترك تقييم على Google:
[Link to Google My Business]

تقييمك يساعدنا على تقديم خدمات أفضل.

شكراً لك! 🙏

النجار المحترف
+965 55270209
```

---

## Facebook Pixel Setup

### Step 1: Create Facebook Business Account

1. Go to: https://business.facebook.com
2. Create account
3. Create business asset (Facebook page)

### Step 2: Install Facebook Pixel

```html
<!-- Add before </head> tag -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_FACEBOOK_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

### Step 3: Track Events

```javascript
// WhatsApp Click
document.querySelector('.whatsapp-button').addEventListener('click', () => {
  fbq('track', 'Contact');
});

// Form Submit
contactForm.addEventListener('submit', () => {
  fbq('track', 'Lead');
});
```

---

## Hotjar Setup (User Behavior Analytics)

### Step 1: Create Account

1. Go to: https://hotjar.com
2. Sign up for free account
3. Add site: carpenter-kuwait.com

### Step 2: Install Tracking Code

```html
<!-- Add before </head> tag -->
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:YOUR_HOTJAR_ID,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');
        r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'//static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

### Step 3: Monitor

- Heatmaps (where users click)
- Session recordings
- Form analysis
- Feedback polls

---

## SEO Tracking Dashboard Setup

### Monthly Metrics to Monitor

```markdown
## SEO Performance Report Template

**Month:** [Date]
**Period:** [Start Date - End Date]

### Google Search Console
- Total Impressions: ___
- Total Clicks: ___
- Average CTR: ___%
- Average Position: ___
- Top Query: ___
- Top Page: ___

### Google Analytics
- Organic Sessions: ___
- Organic Users: ___
- Bounce Rate: ___%
- Average Session Duration: ___%
- Conversion Rate: ___%
- Conversions: ___

### Local SEO (Google My Business)
- Profile Views: ___
- Website Clicks: ___
- Phone Calls: ___
- Directions Requests: ___
- Total Reviews: ___
- Average Rating: ___/5

### Ranking Improvements
- Pages in Top 10: ___
- Pages in Top 20: ___
- New Rankings: ___
- Rankings Improved: ___
- Rankings Lost: ___

### Insights & Action Items
- [Insight 1]
- [Insight 2]
- [Action 1]
- [Action 2]
```

---

## Call Tracking Setup

### Option 1: Google Call Extensions

1. Set up in Google Ads (if using)
2. Add local phone number
3. Track calls as conversions

### Option 2: CallRail or Similar Service

1. Get tracking number: 1-XXX-XXX-XXXX
2. Display on website
3. Track call duration and sentiment

### Option 3: Manual Tracking via GA4

```javascript
// Track phone clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    gtag('event', 'phone_click', {
      'event_category': 'engagement',
      'event_label': link.getAttribute('href')
    });
  });
});
```

---

## Email Marketing Integration

### Option 1: Mailchimp Integration

1. Create Mailchimp account: https://mailchimp.com
2. Create audience/mailing list
3. Add signup form to website
4. Track email engagement

### Option 2: ConvertKit Integration

1. Create account: https://convertkit.com
2. Create form
3. Embed form on website
4. Automate welcome emails

---

## WhatsApp Business API Tracking

### Setup WhatsApp Business Account

1. Go to: https://business.facebook.com/wa/
2. Register your business
3. Get WhatsApp Business Number
4. Enable notifications

### Track WhatsApp Conversations

```javascript
// Log WhatsApp interactions
function trackWhatsAppClick(phone) {
  const timestamp = new Date().toISOString();
  console.log('WhatsApp click:', phone, timestamp);
  
  gtag('event', 'whatsapp_message_sent', {
    'event_category': 'engagement',
    'event_label': 'whatsapp',
    'timestamp': timestamp
  });
}
```

---

## Conversion Funnel Setup

### Step 1: Define Funnel Steps

1. **Landing (Top of Funnel)**
   - Users reach homepage

2. **Awareness (Top of Funnel)**
   - View services section
   - View portfolio

3. **Consideration (Middle of Funnel)**
   - Read about company
   - View testimonials

4. **Decision (Bottom of Funnel)**
   - Fill contact form
   - Click WhatsApp
   - Click phone

5. **Action (Conversion)**
   - Form submission
   - Phone call
   - WhatsApp message

### Step 2: Set Up Goals

In Google Analytics:
1. Go to Admin → Goals
2. Create goal for each conversion type
3. Track funnel completion rate

---

## Advanced: UTM Parameter Tracking

### Use UTM Parameters for Social Media

**Facebook Campaign:**
```
https://carpenter-kuwait.online/?utm_source=facebook&utm_medium=social&utm_campaign=kitchen_cabinets&utm_content=post_image
```

**Instagram Campaign:**
```
https://carpenter-kuwait.online/?utm_source=instagram&utm_medium=social&utm_campaign=furniture_showcase&utm_content=story
```

**WhatsApp Campaign:**
```
https://wa.me/96555270209?utm_source=website&utm_medium=whatsapp&utm_campaign=homepage
```

---

## Privacy & Compliance

### GDPR Compliance (if targeting EU)
- [ ] Add cookie consent banner
- [ ] Get explicit user consent
- [ ] Add privacy policy
- [ ] Allow data deletion requests

### Middle East/Kuwait Privacy
- [ ] Comply with local regulations
- [ ] Add privacy policy (in Arabic)
- [ ] Respect user preferences
- [ ] Secure customer data

```html
<!-- Add Privacy Policy link in footer -->
<a href="privacy-policy.html" target="_blank">سياسة الخصوصية</a>
<a href="terms-of-service.html" target="_blank">شروط الخدمة</a>
```

---

## Performance Benchmarks

### Target Metrics (First 3 Months)

| Metric | Target | Status |
|--------|--------|--------|
| Organic Sessions | 200+ | __ |
| Organic Clicks | 50+ | __ |
| Form Submissions | 5+ | __ |
| Phone Calls | 10+ | __ |
| Rankings (Top 20) | 5+ | __ |
| Local Pack Visibility | Yes | __ |
| Bounce Rate | <60% | __ |
| Avg Session Duration | >2 min | __ |

### Target Metrics (6-12 Months)

| Metric | Target | Status |
|--------|--------|--------|
| Organic Sessions | 1000+ | __ |
| Organic Clicks | 300+ | __ |
| Form Submissions | 20+ | __ |
| Phone Calls | 50+ | __ |
| Rankings (Top 10) | 10+ | __ |
| Google My Business Reviews | 20+ | __ |
| Review Rating | 4.5+/5 | __ |
| Conversion Rate | 3-5% | __ |

---

## Quick Implementation Checklist

- [ ] Create Google Analytics account
- [ ] Add GA4 tracking code to website
- [ ] Set up Google Search Console
- [ ] Submit sitemap.xml
- [ ] Create Google My Business profile
- [ ] Verify business location
- [ ] Create Facebook Business page
- [ ] Install Facebook Pixel
- [ ] Set up conversion tracking
- [ ] Create monthly reporting dashboard
- [ ] Set up email alerts for issues
- [ ] Schedule weekly review meetings
- [ ] Document all tracking IDs
- [ ] Create privacy policy page
- [ ] Add cookie consent banner

---

**Estimated Setup Time:** 3-4 hours
**Ongoing Maintenance:** 1-2 hours per week
**Monthly Review:** 2-3 hours

---

*For questions or issues, contact your web developer or digital marketing specialist.*
