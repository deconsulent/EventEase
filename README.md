# EventEase - Event Management & Tracking Platform

Welcome to **EventEase**, a modern, responsive single-page web application designed to help event managers create event previews, capture registrations with rigorous input validation, track user session states, and monitor real-time check-ins with an interactive Attendance Tracker.

This application has been developed, debugged, and optimized with the assistance of **Microsoft Copilot**.

## Features

- **Dynamic Two-Way Data Binding**: Instantly sync inputs (Event Title, Date, Description, Banner URL) with the live preview card on the dashboard as you type.
- **Hash-Based Router**: Custom routing architecture supporting `#dashboard`, `#register`, `#attendance`, and a graceful `#404` error handler page.
- **Form & Input Validation**: Validation on the registration form checks for non-empty names (minimum 3 characters), email pattern formats, and ticket limits (1-5).
- **Attendance Tracker**: Visual statistics dashboard indicating registered users, present attendees, and a live progress indicator showing attendance rates.
- **State Management**: Persists event information and attendee records in `localStorage` across page updates.

## Technical Architecture

- **Structure**: Semantic HTML5
- **Styling**: Modern, mobile-responsive Vanilla CSS featuring custom HSL gradients and glassmorphism cards.
- **Logic**: Pure Object-oriented Vanilla Javascript (SPA setup).
- **Assisted Tooling**: Developed using generative prompt design with Microsoft Copilot.
