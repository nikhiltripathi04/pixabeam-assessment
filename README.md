# PixaBeam Technical Assessment: Event RSVP Platform

## Project Description

This repository contains the submission for the Database Management role technical assessment from PixaBeam. The project is a full-stack web application that allows users to view and RSVP to events. It is built with Next.js for the front-end and leverages Supabase for the database and backend services.

## Features

  * **Event Listing:** The main page fetches and displays a list of all upcoming events from the database.
  * **Dynamic Event Pages:** Each event in the list links to a dedicated page that displays its specific details.
  * **RSVP Functionality:** Users can submit an RSVP (Yes, No, or Maybe) for any event. The system is designed to handle both new RSVPs and updates to existing ones.

## Technology Stack

  * **Framework:** Next.js
  * **Backend-as-a-Service:** Supabase
  * **Database:** PostgreSQL (via Supabase)
  * **Language:** JavaScript
  * **Package Manager:** npm

## Prerequisites

Before you begin, ensure you have the following installed on your system:

  * Node.js (v18 or later is recommended)
  * npm (Node Package Manager)

## Installation and Setup

To get a local copy up and running, please follow these steps.

1.  **Clone the repository**
    git clone https://github.com/your-username/pixabeam-assessment.git

2.  **Navigate to the project directory**
    cd pixabeam-assessment

3.  **Install dependencies**
    npm install

4.  **Configure environment variables**
    Create a new file named `.env.local` in the root directory of the project. Add your Supabase project credentials to this file as shown below. These keys can be found in your Supabase project's API settings.

    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

## Running the Application

To start the local development server, run the following command:
npm run dev

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) in your browser to view the application.