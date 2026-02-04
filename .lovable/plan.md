
# Toto's Bureau - Pet Subscription Box MVP

## Overview
A mobile-first web app for UAE pet owners to subscribe to monthly surprise boxes for their cats and dogs. Features per-pet subscriptions, safety-first personalization, and a shared delivery schedule.

---

## Brand & Design

### Visual Identity
- **Logo**: Use the provided Toto's Bureau mascot (cool dog with teal hat & sunglasses)
- **Colors**: Teal (#3ECFB2) primary with golden/amber accents (#F5A623), dark charcoal text
- **Style**: Card-based, playful yet clean, generous white space
- **Mode**: Light and dark theme support

---

## Pages & Features

### 1. Marketing Landing Page
- Hero section with mascot and tagline ("Surprise boxes your pet will love")
- How it works (3 steps with icons)
- Pricing table showing Cat vs Dog tiers (1/3/6/12 months)
- "What's in the box?" teaser (no spoilers, just categories)
- FAQ accordion
- Footer with CTA to sign up

### 2. Authentication
- Sign up with email/password
- Login page
- Forgot password flow
- Demo login button for testing (pre-seeded user)

### 3. Onboarding Wizard (Post-Signup)
**Step A - Delivery Address**
- Mobile number (UAE format)
- Emirate dropdown (Dubai, Abu Dhabi, Sharjah, etc.)
- Area, Building, Apartment fields
- Delivery time expectation shown based on emirate

**Step B - Add Your First Pet**
- Pet name
- Type (Cat/Dog) - required
- Age group (Kitten/Puppy, Adult, Senior) - required
- Allergies (multi-select tags) - optional
- Things to avoid (multi-select tags) - optional
- Swap preference note (e.g., "no toys") - optional

**Step C - Choose Subscription & Checkout**
- Tier selection cards (1/3/6/12 months with savings %)
- Price display in AED
- Simulated checkout with "Test Payment"
- Confirmation page with receipt

### 4. Dashboard (Account Home)
- Welcome banner with mascot
- Summary cards:
  - Pets (count, "Add pet" if under 5)
  - Active subscriptions
  - Next delivery window
  - Address summary
- Quick actions: Add pet, Manage delivery, View schedule
- Shared delivery schedule (upcoming boxes grouped by date)

### 5. Pets Management
**Pet List View**
- Cards for each pet with avatar/icon, name, type, subscription status
- "Add Pet" button (disabled at 5 with tooltip)

**Pet Detail/Edit**
- View/edit profile fields
- If within cutoff window: banner "Changes locked for this cycle"
- Pending changes shown when applicable

### 6. Subscriptions
**Subscription List**
- Per-pet subscription cards with status badge
- Tier, next dispatch date, end date

**Subscription Detail**
- Full details: tier, price paid, start/end dates, status
- Actions: Change tier, Cancel subscription
- Cancellation keeps access until end date

### 7. Delivery Management
- Edit address form
- Emirate-based delivery expectation copy
- Cutoff day information

### 8. Admin Panel (Protected)
- Manage pricing table (CRUD for cat/dog × 1/3/6/12)
- Set cutoff days (system setting)
- Configure swap rules (exclusion key → fulfillment note)
- View users, pets, subscriptions (read-only)

---

## Backend & Database

### Supabase Tables
- **profiles** - extends auth.users with display info
- **user_roles** - role-based access (admin/user)
- **addresses** - delivery details per user
- **pets** - pet profiles with allergies/preferences as JSON
- **pricing** - configurable pricing by pet type and tier
- **subscriptions** - per-pet subscription records
- **payments** - payment transaction records
- **receipts** - generated receipt references
- **settings** - system config (cutoff days)
- **swap_rules** - exclusion templates

### Authentication & Security
- Supabase Auth with email/password
- Row-Level Security on all tables
- Admin role check for admin routes
- Security definer functions to avoid RLS recursion

### Business Logic
- Max 5 pets per user (enforced)
- Cutoff window calculation for change locks
- Pending changes stored on pet profile
- Subscription status management (active/cancelled/expired)

---

## Demo Data (Seeded)
- Demo user: demo@totosbureau.ae / password123
- 2 pets: "Mochi" (cat, adult) and "Bruno" (dog, puppy)
- Active subscriptions on both
- Sample address in Dubai
- Admin user for admin panel access

---

## Key UX Details
- Currency always shown as AED
- Box contents kept as surprise ("treats, toys, accessories, care items")
- Safety messaging for allergens/avoid list
- Clear empty states throughout
- Form validation with helpful error messages
- Mobile-first navigation with bottom nav on mobile

---

## Payment (MVP)
- Simulated "Test Payment" flow
- Card form UI (for visual completeness)
- Instant success after "Pay" click
- Receipt generation and confirmation screen

