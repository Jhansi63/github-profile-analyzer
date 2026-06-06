# GitHub Profile Analyzer API

## Description
A Node.js and Express.js backend service that analyzes GitHub profiles using the GitHub API and stores insights in MySQL.

## Tech Stack
- Node.js
- Express.js
- MySQL
- GitHub API

## API Endpoints

### Analyze Profile
POST /api/profiles/:username

### Get All Profiles
GET /api/profiles

### Get Single Profile
GET /api/profiles/:username

## Setup

1. npm install
2. Configure .env
3. Run npm run dev