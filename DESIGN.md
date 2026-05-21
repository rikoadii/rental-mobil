---
name: Pro-Drive Mobility
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#434654'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#4c5e83'
  on-secondary: '#ffffff'
  secondary-container: '#bfd2fd'
  on-secondary-container: '#475a7e'
  tertiary: '#5e3c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#7d5200'
  on-tertiary-container: '#ffca81'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#d7e2ff'
  secondary-fixed-dim: '#b4c7f1'
  on-secondary-fixed: '#041b3c'
  on-secondary-fixed-variant: '#34476a'
  tertiary-fixed: '#ffddb3'
  tertiary-fixed-dim: '#ffb950'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#624000'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The design system is built to evoke immediate trust, efficiency, and reliability, specifically tailored for the Indonesian automotive rental market. The brand personality is professional yet accessible, ensuring that users feel secure throughout the booking journey.

The aesthetic follows a **Corporate/Modern** style, emphasizing high-quality execution over decorative flair. It utilizes generous whitespace to reduce cognitive load during complex booking processes, while maintaining a high-density information architecture typical of leading travel platforms. The goal is to provide a seamless, "no-surprises" experience from car selection to checkout.

## Colors
This design system centers on a deep "Trust Blue" (#0052CC) to project authority and technological stability. 

- **Primary:** Used for main actions, brand identity, and active states.
- **Secondary:** A dark slate used for high-level navigation and deep text contrast.
- **Functional Colors:** We utilize a vibrant "Success Green" for confirmed bookings and "Error Red" for critical alerts or unavailability.
- **Neutrals:** A palette of cool grays provides soft backgrounds and subtle borders, ensuring the primary blue remains the focal point of the interface.

## Typography
We use **Inter** across all levels of the design system to ensure maximum legibility and a modern, systematic feel. The type scale is optimized for information-heavy car specification lists and pricing tables.

- **Headlines:** Bold weights are used for car models and section titles to create a clear visual anchor.
- **Body:** Regular weights with ample line height ensure readability for terms and conditions and vehicle descriptions.
- **Pricing:** Price points should always use `headline-md` or `headline-lg` in the primary blue to ensure users can quickly compare options.

## Layout & Spacing
The design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. We utilize an 8px base unit for all spacing increments to maintain mathematical harmony and alignment.

- **Desktop:** 24px margins with 24px gutters. Use the `container-max` to prevent content from becoming too wide on ultra-wide monitors.
- **Mobile:** 16px margins to maximize screen real estate.
- **Component Spacing:** Use `md` (16px) for internal padding within cards and `lg` (24px) for vertical spacing between sections.

## Elevation & Depth
Depth is used purposefully to indicate interactivity and importance. We avoid heavy skeuomorphism in favor of **Ambient Shadows**.

- **Level 0 (Flat):** Used for the main background.
- **Level 1 (Low):** Subtle outlines (1px #E1E4E8) for input fields and non-clickable containers.
- **Level 2 (Medium):** Soft shadows (Y: 4px, Blur: 12px, Opacity: 8% Black) for car cards and search widgets. This creates a floating effect that draws the eye.
- **Level 3 (High):** Used exclusively for sticky footers (containing mobile price/CTA) and modals.

## Shapes
We use a **Rounded** shape language to soften the professional aesthetic, making the platform feel more welcoming. 

- **Standard Elements:** Buttons, inputs, and car cards use a 0.5rem (8px) radius.
- **Large Elements:** Featured banners or promotional cards use a 1rem (16px) radius.
- **Icons:** Should follow the rounded theme, avoiding sharp corners in their internal paths where possible.

## Components
- **Buttons:** The primary button is solid #0052CC with white text. It should have a minimum height of 48px to ensure accessibility.
- **Car Cards:** These are the most critical components. They must feature a high-quality vehicle image, clear seating capacity icons, fuel type, and transmission. The price should be prominently displayed in the bottom right corner.
- **Input Fields:** Use clear labels and placeholder text that guides the user (e.g., "Where are you going?"). Active states are indicated by a 2px Primary Blue border.
- **Search Widget:** A high-contrast component that sits at the top of the landing page, utilizing a light gray background to distinguish it from the hero section.
- **Badges/Chips:** Used for "Best Seller," "Instant Confirmation," or "Discount %." Use subtle background tints of success or primary colors.
- **Pricing Hierarchy:** Current price in `headline-md`, strike-through original price in `body-sm` gray, and "per day" suffix in `body-sm`.