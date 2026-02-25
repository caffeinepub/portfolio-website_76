# Specification

## Summary
**Goal:** Build a single-page personal portfolio website with a dark cyberpunk theme, animated particle background, and interactive section-based navigation.

**Planned changes:**
- Animated CSS particle system (~50 floating particles) fixed to the background, non-interactive, layered behind all content
- Fixed frosted-glass top navigation with logo/name and links: Home, CV, Experience, Hobbies, Contact, Socials — with animated hover underlines and section switching via React state
- Hero/Landing section with animated gradient headline, tagline, and five CTA buttons (CV, Experience, Hobbies, Contact, Socials) featuring shine sweep, lift, and neon glow hover effects
- CV section with glassmorphism card showing placeholder Education, Skills (badge grid), Work History, and Certifications, with staggered fade-in-up animations
- Experience section with a responsive card grid — each card has a top color-bar reveal, lift + rotateX, and glow border on hover, displaying placeholder title/company/date/description
- Hobbies & Activities section with emoji-icon cards in a responsive grid, same hover effects as experience cards
- Contact section with a glassmorphism form (Name, Email, Subject, Message), glowing focus inputs, animated submit button, and local-state success message on submission
- Socials section with large circular icon buttons for LinkedIn, GitHub, Twitter/X, Instagram, and Email — 360deg rotation, scale, and neon glow on hover
- Cohesive dark cyberpunk theme: deep navy animated gradient background, cyan (#00f5ff) and magenta (#ff00ff) accents, gradient text clip headings, frosted-glass surfaces, fully responsive to 768px

**User-visible outcome:** Users can visit a polished, animated portfolio site, navigate between sections without page reloads, interact with hover-animated buttons and cards, fill out a contact form, and view social links — all in a dark cyberpunk visual style.
