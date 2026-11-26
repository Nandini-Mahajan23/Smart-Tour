SMARTTOUR — WORKING DEVELOPMENT VERSION

This is a new project folder (not the earlier prototype).

WHAT WORKS
- Frontend website and trip planner form.
- Node.js + Express backend.
- Frontend sends form data to Express using POST /api/trips/generate.
- Different curated sample place lists for Bhopal, Jaipur, Manali, Goa, Delhi, Mumbai, Indore, Udaipur and Agra.
- Different day-wise itinerary output based on selected destination, duration and interests.
- Illustrative budget breakdown.
- Generic fallback for unlisted city names, clearly labelled as generic sample suggestions.
- Save Trip in browser localStorage.

NOT YET IMPLEMENTED
- MongoDB / persistent database.
- Live Gemini or OpenAI API.
- Real-time prices, live maps, hotel booking or user login.
The itinerary generator currently uses curated sample data and rule-based logic. Do not describe it as live AI.

RUN ON MAC IN VS CODE
1. Extract this ZIP.
2. VS Code > File > Open Folder > choose SmartTour_Working_Project.
3. Terminal > New Terminal.
4. Run: npm install
5. Run: npm start
6. Open: http://localhost:3000
Keep the terminal open while testing. Stop server with Control + C.

TEST
Try Jaipur for 3 days, then Manali for 3 days. The sample places should differ.
Try an unlisted city: generic suggestions are shown with a notice.

STRUCTURE
server.js
package.json
data/destinations.js
public/index.html
public/styles.css
public/app.js
README.txt
