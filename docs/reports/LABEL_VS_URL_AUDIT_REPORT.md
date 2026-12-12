# Navigation Label vs Destination URL Audit Report

Audit of every navigation link in `Footer.tsx`, `Header.tsx`, and `site.ts` where the visible label differs from the destination URL slug or page title.

---

## 1. Footer (`src/components/layout/Footer.tsx`) Mismatches

| Section | Current Label | Destination URL | Recommended Match |
| --- | --- | --- | --- |
| Free Tools & Academy | `Pilot Blogs` | `/blogs` | `Blogs` |
| Free Tools & Academy | `About AOT` | `/about-us` | `About Us` |
| Free Tools & Academy | `Careers / Jobs` | `/jobs` | `Jobs` |
| Free Tools & Academy | `Book Counseling` | `/book-free-counseling` | `Book Free Counseling` |
| Free Tools & Academy | `Captain Faculty` | `/faculty-and-mentors` | `Faculty & Mentors` |
| Free Tools & Academy | `Results & Reviews` | `/student-results-hall-of-fame` | `Hall of Fame & Reviews` |
| Free Tools & Academy | `Syllabus PDF` | `/free-resources/syllabus-download` | `Syllabus Download` |
| Free Tools & Academy | `Cost Calculator` | `/pilot-guide/pilot-training-cost-calculator` | `Pilot Training Cost Calculator` |
| Pilot Career Guides | `Pilot Salary 2027` | `/pilot-guide/pilot-salary-in-india-2026` | `Pilot Salary 2027` (or update slug to `-2027` + 301 redirect) |
| Pilot Career Guides | `30-Hr Simulator` | `/pilot-guide/flight-simulator-training-cpl` | `Flight Simulator Training` |
| DGCA & Cadet Courses | `DGCA CPL Ground` | `/programs/dgca-cpl-ground-classes` | `DGCA CPL Ground Classes` |
| DGCA & Cadet Courses | `RTR(A)` | `/programs/rtr-aero-classes` | `RTR(A) Radio Classes` |

---

## 2. Header Mega Menu (`Header.tsx` & `site.ts`) Mismatches

| Menu | Current Label | Destination URL | Notes |
| --- | --- | --- | --- |
| Pilot Guide | `Pilot Salary in India 2027` | `/pilot-guide/pilot-salary-in-india-2026` | Label says `2027`, URL slug still ends in `-2026` |
| Programs | `Commercial Pilot License (CPL)` | `/programs/dgca-cpl-ground-classes` | Live-site label mapped to `/programs/dgca-cpl-ground-classes` |
| Programs | `Cadet Pilot Programs` | `/programs/air-india-cadet-programme` | Label is general, URL is Air India specific |
| Programs | `Type Rating (A320 / B737)` | `/programs/type-rating-prep` | Label includes aircraft types, URL is `type-rating-prep` |

---

## 3. Exact Matches Already Verified
- **Bottom Footer Bar**: `Scholarship` (`/#scholarship`), `Refund Policy` (`/refund-policy`), `Payments` (`/payments`), `Disclaimer` (`/disclaimer`), `Privacy Policy` (`/privacy-policy`), `Terms & Conditions` (`/terms-and-conditions`).
- **Top Header**: `Airline Preparation Classes` (`/airline-preparation-classes`), `Contact Us` (`/contact`), `FAQs` (`/faqs`), `Eligibility Quiz` (`/eligibility-quiz`).
