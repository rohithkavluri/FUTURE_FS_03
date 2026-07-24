# Spice Garden Restaurant - Premium Local Business Website

A modern, professional, and fully responsive local business website designed for **Spice Garden Restaurant** (a fine-dining heritage Indian restaurant). Built using semantic HTML5, vanilla CSS3, and modern vanilla JavaScript.

---

## 🎨 Theme & Design Aesthetics

- **Color Scheme**: Dark, luxurious warm saffron and charcoal theme.
  - **Saffron Orange**: `#d97706` (Primary accent)
  - **Saffron Gold**: `#f59e0b` / `#d4af37` (Secondary highlights)
  - **Obsidian Dark**: `#0c0a09` (Main body backgrounds)
  - **Card Obsidian**: `#1c1917` (Elevated panel backgrounds)
- **Glassmorphism**: Soft semi-transparent layers with `backdrop-filter: blur(12px)` and light border contours (`rgba(255, 255, 255, 0.05)`).
- **Typography**: 
  - Elegant headings set in **Playfair Display** (evoking high-end gourmet dining).
  - Modern body text set in **Outfit** (improving readability and clean interface layout).
- **Animations**: Subtle, lightweight scroll-triggered reveals, cards hovering elevations, sliding mobile navigation sidebar drawers, and custom overlay fade-ins.

---

## 📁 Project Folder Structure

The project has been cleaned and structured exactly as specified:

```text
restaurant-website/
│
├── index.html          # Home Page (Hero, recommendations, testimonials, features)
├── about.html          # About Page (Heritage story, mission/vision, head chef bio)
├── menu.html           # Menu Catalog (Search bar, category tabs, dynamic cards)
├── gallery.html        # Photo Gallery (Grid, zoom hover overlay, lightbox carousel)
├── reservation.html    # Table Reservation Desk (Validation forms, success summary modals)
├── contact.html        # Contact Desk (Address panels, dark Google Map, message form, toasts)
├── favicon.ico         # Custom favicon
│
├── css/
│   ├── style.css       # Variable tokens, resets, layouts, footer/header components
│   ├── responsive.css  # Mobile and tablet layout media queries overrides
│   └── animation.css   # Animation keyframes, transition utilities, reveal states
│
├── js/
│   ├── script.js       # Sticky nav, page loader, mobile hamburger, viewport triggers
│   ├── menu.js         # Menu local DB, food card generator, search and tag filter logic
│   ├── reservation.js  # Booking validations, future date boundaries, modal summaries
│   └── contact.js      # Message inputs checks, mock transmission, toast overlays
│
└── images/
    ├── hero/           # Hero full screen backgrounds
    ├── menu/           # Food card graphics (starters, main, biryani, Chinese, desserts, drinks)
    ├── gallery/        # Lightbox high-resolution visual tours
    └── chef/           # Culinary architect profile pictures
```

---

## 🚀 Key Implementation Features

1. **Preloader Screens**: A smooth CSS pre-loading animation screen displays while image assets are loaded, then fades out softly.
2. **Sticky Header**: Dynamic glassmorphic navigation bar that blurs the background and contracts in size once scrolling is initiated.
3. **Scroll Reveal**: Lightweight custom IntersectionObserver system that fades and slides sections into view as the guest scrolls.
4. **Dynamic Menu Filtering**: Users can filter dishes by category (Starters, Biryani, Desserts, etc.) and search items dynamically in real-time by text matching.
5. **Custom Lightbox Gallery**: Fully functional slide-show lightbox modal on the Gallery page supporting mouse clicks, next/prev slide actions, and keyboard arrow controls.
6. **Form Validations**: Standard real-time pattern validations on reservation and contact inputs:
   - Restricts reservation dates to today and future calendar dates.
   - Restricts guest seating counts between 1 and 20.
   - Shows detailed error descriptors immediately underneath offending inputs.
7. **Success Modals & Toasts**:
   - Booking table triggers a gorgeous overlay detailing their reservation details.
   - Message transmission triggers a sliding toast alert in the bottom corner of the viewport.

---

## 🛠️ Local Development & Viewing

1. Double-click any `.html` page to open it directly in your web browser (e.g. `index.html`).
2. Alternatively, open the project in **Visual Studio Code** and use the **Live Server** extension to host it locally.
3. The site loads CSS and JavaScript files from local directory paths and downloads Font Awesome icons via secure CDN.
