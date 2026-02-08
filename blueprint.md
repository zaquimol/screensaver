
# Project Blueprint

## Overview

This project creates a web page that mimics a Google-style screensaver. It displays a series of background images that change periodically, along with the current time and weather for the user's location.

## Implemented Features

### Design and Style
*   **Layout:** A full-screen background image with time and weather information in the bottom-right corner.
*   **Typography:** Uses the "Google Sans" font for a clean, modern look.
*   **Visual Effects:** Smooth transitions between background images.

### Functionality
*   **Dynamic Background:** Background images start in a random order and cycle every 5 minutes, avoiding immediate repeats.
*   **Automatic Geolocation:** Detects the user's location to provide relevant information.
    *   Attempts to use the browser's high-accuracy geolocation first.
    *   Falls back to IP-based geolocation if permission is denied.
*   **Localized Time:** The current time is displayed based on the user's local timezone and updated every second.
*   **Localized Weather:** Shows the current weather conditions for the user's detected location.
*   **Dynamic Temperature Units:** Automatically switches between Celsius and Fahrenheit based on the user's country.

## Current Plan

*   **HTML Structure:** The HTML is complete.
*   **CSS Styling:** The CSS is complete, with final adjustments made by the user.
*   **JavaScript Logic:** Update `main.js` to implement:
    1.  A function to request browser geolocation.
    2.  A fallback function to get location via an IP lookup API.
    3.  Logic to determine temperature unit (Celsius/Fahrenheit) based on the country.
    4.  An improved image slideshow function that shuffles the image array to prevent repeats.
    5.  An initialization function to orchestrate the location detection and data fetching.
