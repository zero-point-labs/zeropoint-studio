# Zeropoint Studio – PRD

## 1. Overview

**Zeropoint Studio** is an internal and client-facing platform designed to streamline how web agency projects are managed, from lead capture to onboarding, project execution, and ongoing client website management.

The platform will have two major areas:
1. **Admin Panel (Internal Use)** – For agency owners and team members to manage leads, clients, projects, files, communication, and invoices.
2. **Client Portal** – For clients to access project details, analytics, form submissions, products/listings, and communicate with the agency.

Goal: Provide a single source of truth for all client-related data, automate repetitive workflows (like onboarding and PRD generation), and enhance client experience with a professional, self-serve dashboard.

---

## 2. Objectives

- **Centralize Operations:** Consolidate leads, client information, projects, communication, and assets in one platform.
- **Automate Onboarding:** Generate a detailed, AI-assisted PRD.md based on onboarding session notes and selected features.
- **Client Empowerment:** Give clients access to manage their websites, view analytics, and respond to leads.
- **Professionalize Agency Workflow:** Track events, generate invoices, and have a structured timeline per client.

---

## 3. Users & Roles

### Admins
- Agency owner
- Project managers
- Developers / designers

### Clients
- Business owners
- Marketing managers
- Client-side collaborators

---

## 4. Features & Requirements

### 4.1 Admin Panel (Internal)

#### 4.1.1 Leads CRM
- **Create Lead** manually or automatically via integrated forms.
- **Fields:** Name, Email, Phone, Source, Status (New, Contacted, Qualified, Lost, Won).
- **View/Filter/Sort** leads by status, date created, source.

#### 4.1.2 Clients CRM
- **Client Profile:** Name, Company, Industry, Email, Phone, Notes.
- **Projects Tab:** List of active/past projects with status.
- **Files/Assets:** Logos, brand guidelines, videos (stored securely).
- **Git Repository Links:** Store GitHub/GitLab repo links per project.
- **Events Timeline:** Automatically log key events (onboarding date, contract signed, invoices paid).
- **Invoices:** Generate and attach invoices (PDFs).

#### 4.1.3 Onboarding & PRD Generator
- **Onboarding Form:** Capture notes, selected features, design level, pages needed.
- **AI PRD Generator:** Use GPT API to turn notes into a well-structured PRD.md containing:
  - Project Summary
  - Goals
  - Sitemap / Page List
  - Design Level (Normal → Extreme)
  - Features Checklist (Forms, Analytics, Blog, Product Catalog, etc.)
  - Estimated Price Breakdown
- **Manual Edit:** Allow editing PRD.md before saving to project.

#### 4.1.4 Pricing Calculator
- Rule-based cost calculation:
  - Base website price
  - Extra per-page fee
  - Feature add-ons (e.g. blog, booking system, analytics, e-commerce)

#### 4.1.5 Communication Log
- Manual note-taking per client
- Email integration (Phase 2 or later)

---

### 4.2 Client Portal

#### 4.2.1 Dashboard
- Project overview with status (Discovery, In Progress, Live)
- Quick access to invoices, files, and PRD.md

#### 4.2.2 Website Management
- **Analytics:** Connect to GA4 or Plausible, display traffic, top pages, conversions.
- **Form Submissions:**
  - View submissions with name, email, message, date.
  - Click "Reply" → Opens prefilled email (subject + quoted message).
  - **BCC Tracking (Optional):** If configured, BCC system email to capture reply and log it.
- **Items / Product Manager:**
  - CRUD for dynamic content: products, car listings, real estate, etc.
  - Fields: Title, Description, Price, Image, Status.
- **Blog Manager (optional):**
  - Simple WYSIWYG editor to create blog posts.
- **Settings:**
  - Business info (name, email, phone)
  - Billing (view invoices, payment history)
  - User management (add/remove team members)

---

### 4.3 Email & Communication (Phase 2+)

#### 4.3.1 Basic Implementation
- Generate reply links with prefilled subject/body (mailto or Gmail compose URL)
- BCC to internal tracking email to log conversation

#### 4.3.2 Advanced Implementation
- OAuth integration for Gmail & Outlook
- Real-time sync for inbound and outbound messages
- Store full conversation history in threads

---

## 5. Technical Architecture

### 5.1 Frontend
- **Framework:** Next.js (React)
- **UI:** TailwindCSS + shadcn/ui
- **State Management:** Zustand or React Query for data fetching

### 5.2 Backend
- **API:** Next.js API routes or standalone Node server
- **Database:** PostgreSQL (Supabase or Neon)
- **Auth:** Appwrite or Supabase Auth (email/password, OAuth for clients)
- **File Storage:** S3-compatible (Supabase, Cloudflare R2)

### 5.3 Integrations
- **AI:** OpenAI GPT API for PRD generation
- **Analytics:** GA4 or Plausible API
- **Email:** Initially mailto links + BCC, later Gmail/Outlook API
- **Payments:** Stripe for invoicing & billing

---

## 6. Database Schema (High-Level)

### Tables
- **users** – id, name, email, role (admin/client)
- **clients** – id, company_name, contact_info, status
- **projects** – id, client_id, title, status, repo_url, created_at
- **leads** – id, name, email, source, status, notes
- **onboarding** – id, project_id, notes, design_level, features
- **prds** – id, project_id, content (markdown), version
- **files** – id, project_id, url, type
- **invoices** – id, project_id, amount, status, due_date, pdf_url
- **form_submissions** – id, project_id, form_name, sender_email, message, received_at
- **items** – id, project_id, type, title, description, price, image_url, status
- **events** – id, project_id, type, description, timestamp

---

## 7. Milestones & Phases

### Phase 1 (MVP)
- Admin CRM (leads + clients)
- Onboarding + PRD generation
- Pricing calculator
- File storage
- Project tracker

### Phase 2
- Client portal with dashboard, analytics (read-only), form submissions
- Reply links with context + BCC logging
- Invoices view & payment history

### Phase 3
- Git repository integration
- Full two-way email sync (optional)
- Advanced analytics (conversion tracking)
- Product/catalog manager for clients

---

## 8. Risks & Challenges
- **Scope Creep:** Risk of trying to build too much at once. Mitigate by strict MVP focus.
- **Email Integration:** OAuth and sync are complex; may delay rollout.
- **Data Security:** Multi-tenant system requires strict isolation of client data.
- **AI PRD Quality:** May need prompt tuning and manual review to ensure reliability.

---

## 9. Success Metrics
- Time saved per project (measured vs. old workflow)
- Client satisfaction (portal adoption, support tickets reduced)
- Faster turnaround from lead → closed project
- Increased revenue per client (upsells via portal)

---
