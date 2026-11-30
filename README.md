# VELO COMMUTER — Bespoke Bicycle Builder, Multi-Payment Storefront & Admin Portal

A modern, responsive e-commerce storefront, interactive custom bicycle studio, and store owner admin dashboard built with **HTML5, CSS3, and Vanilla JavaScript** (zero build tools required — works directly on **GitHub Pages** or any static web server).

---

## ✨ Key Features

### 1. Bespoke Bicycle Builder (`index.html`)
- **Live Studio SVG Visualizer**: Dynamically updates frame geometry (Urban Diamond, Step-Through City, All-Road Gravel, Track Fixie), 6 custom paint finishes, handlebars, saddles, wheelsets, drivetrains (Gates Carbon Belt, Shimano Alfine 8-Spd, 1x11, Single Speed), and utility add-ons.
- **Real-Time Pricing & Spec Sync**: Automatically computes total build cost and adds your exact custom configuration to the shopping cart.

### 2. Urban Commuter Accessories Storefront (`index.html`)
- **12 Verified Commuter Products**: Waterproof rolltop panniers, commuter daypacks, StVZO headlights, radar brake taillights, folding & D-locks, magnetic visor helmets, reflective shells, windblock gloves, CNC multi-tools, pocket floor pumps, and brass bells.
- **Live Filtering & Search**: Instant search bar, category filter pills, price/rating sorting, and Quick View modals.

### 3. Slide-Over Cart & Multi-Payment Checkout (`js/cart.js`)
- **Persistent Cart Drawer**: LocalStorage persistence, quantity controls, free shipping progress tracker ($75 threshold), and promo codes (`COMMUTE10`, `VELO50`, `FREESHIP`).
- **4 Payment Modes**:
  - 💳 **Online Card & Digital Wallet** (Visa, Mastercard, Apple Pay, Google Pay)
  - 💵 **Cash on Delivery (COD)** (Doorstep payment, tracked as `Pending` until collected)
  - 📅 **0% Interest Split EMI** (3, 6, or 12-month installment calculator)
  - 📱 **UPI & Direct Bank Wire** (QR & VPA checkout)

### 4. Store Owner Admin Command Center (`admin.html` & `login.html`)
- **Authentication Portal (`login.html`)**: Dual login for Store Owner Admin and Riders, with 1-click Demo Login buttons.
- **Live Order Management (`admin.html`)**: Every order placed on the storefront checkout syncs via `localStorage` into the Admin Dashboard.
- **Payment & Fulfillment Controls**: Filter by payment mode (`Online`, `COD`, `EMI`, `UPI`), 1-click **"Mark Cash Collected"** for COD deliveries, update workshop assembly status, view/print packing slips, and export orders as JSON.
- **Workshop Appointments**: View and manage service bookings scheduled from the storefront.

### 5. Community & Flagship Care (`js/interactive.js`)
- **Customer Review Carousel**: Auto-playing rider testimonials with manual arrows and pagination dots.
- **Flagship Studios & Service Booking Modal**: 4 workshop locations (Portland, Seattle, San Francisco, Brooklyn) with interactive date/time slot booking.
- **Animated FAQ Accordion**: Smooth collapsible answers covering belt drives, shipping, warranties, and payment options.

---

## 🚀 Getting Started

### Option 1: Run Locally
```bash
# Clone the repository
git clone https://github.com/<your-username>/velo-commuter-storefront.git
cd velo-commuter-storefront

# Start a local static server (Python 3)
python -m http.server 3000
```
Then open:
- **Storefront**: `http://localhost:3000/`
- **Login Portal**: `http://localhost:3000/login.html`
- **Admin Dashboard**: `http://localhost:3000/admin.html`

On Windows, you can also double-click `start.bat` to start the server and open your browser automatically.

### Option 2: Deploy to GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages → Source**, select your `main` branch (`/` root), and click **Save**.
3. Your storefront, login portal, and admin dashboard will be live immediately with zero build step.

---

## 📁 Project Structure

```text
velo-commuter-storefront/
├── index.html          # Main storefront, bike builder, checkout & modals
├── login.html          # Store Owner & Customer login portal
├── admin.html          # Store Owner Admin Command Center
├── start.bat           # Windows quick launcher
├── start.ps1           # PowerShell quick launcher
├── .gitignore          # Git ignore rules
├── css/
│   ├── style.css       # Core theme, layout, carousel, workshop & FAQ styles
│   ├── builder.css     # Bike visualizer & SVG reactive styles
│   ├── store.css       # Product grid, filters & modal styles
│   ├── cart.css        # Slide-over cart drawer & checkout styles
│   └── admin.css       # Admin dashboard layout, KPI cards & table styles
├── js/
│   ├── data.js         # Product & builder configuration data
│   ├── app.js          # Theme toggle, navbar, toasts & newsletter
│   ├── builder.js      # Bike builder pricing & spec synchronization
│   ├── store.js        # Live storefront search, sort & category filters
│   ├── cart.js         # Cart drawer, promo codes & multi-payment checkout
│   ├── interactive.js  # Review carousel, workshop booking & FAQ accordion
│   └── admin.js        # Admin order tracking, KPIs & packing slips
└── images/             # Product & hero photography
```
