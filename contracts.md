# Hit the Island Game - API Contracts & Integration Plan

## Current Frontend Implementation

### Components Created:
1. **MainMenu.jsx** - Game start screen with Start Game and Leaderboard buttons
2. **GameCanvas.jsx** - Main game logic with HTML5 Canvas rendering
3. **GameScreen.jsx** - Game wrapper with level management and modals
4. **Leaderboard.jsx** - Displays top player scores
5. **mock.js** - Contains mock leaderboard data

### Mock Data Currently Used:
**Location**: `/app/frontend/src/utils/mock.js`
- `mockLeaderboard` - Array of 10 player scores with:
  - id, playerName, score, level, date

### Frontend State Management:
- Game score tracking
- Level progression (starts at 1, increments on completion)
- Shots remaining per level
- Island hit detection and scoring
- Combo multipliers

## API Contracts for Backend

### 1. Submit Score
**Endpoint**: `POST /api/scores`
**Purpose**: Save player score after game over

**Request Body**:
```json
{
  "playerName": "string",
  "score": "number",
  "level": "number"
}
```

**Response**:
```json
{
  "id": "string",
  "playerName": "string",
  "score": "number",
  "level": "number",
  "date": "string (ISO date)",
  "rank": "number"
}
```

### 2. Get Leaderboard
**Endpoint**: `GET /api/leaderboard?limit=10`
**Purpose**: Fetch top player scores

**Response**:
```json
[
  {
    "id": "string",
    "playerName": "string",
    "score": "number",
    "level": "number",
    "date": "string"
  }
]
```

## Database Schema

### Collection: `game_scores`
```python
{
  "_id": ObjectId,
  "playerName": str,
  "score": int,
  "level": int,
  "createdAt": datetime
}
```

**Indexes**:
- score (descending) for leaderboard queries

## Backend Implementation Tasks

1. **Create MongoDB Model** (`/app/backend/models/game_score.py`):
   - GameScore model with validation
   - Fields: playerName, score, level, createdAt

2. **Create API Endpoints** (`/app/backend/routes/game_routes.py`):
   - POST /api/scores - Save game score
   - GET /api/leaderboard - Get top scores (default limit: 10)

3. **Input Validation**:
   - playerName: 1-50 characters, alphanumeric + spaces
   - score: positive integer
   - level: positive integer (1+)

## Frontend Integration Changes

### Files to Update:

1. **GameScreen.jsx** - Add API call on game over:
```javascript
// When game ends, prompt for player name and submit score
const submitScore = async (playerName) => {
  const response = await axios.post(`${API}/scores`, {
    playerName,
    score: totalScore,
    level
  });
  // Show rank achieved
};
```

2. **Leaderboard.jsx** - Replace mock data:
```javascript
// Change from:
setLeaderboard(mockLeaderboard);

// To:
const response = await axios.get(`${API}/leaderboard?limit=10`);
setLeaderboard(response.data);
```

3. **Remove mock.js** after backend integration

## Additional Features (Optional Enhancements)

1. **Player Name Entry Modal** - Show input dialog after game over
2. **Personal Best Tracking** - Store player's best score in localStorage
3. **Daily/Weekly Leaderboards** - Add time-based filtering
4. **Game Statistics** - Track total games played, average score, etc.

## Integration Steps

1. ✅ Frontend complete with mock data
2. ⏳ Create backend models and routes
3. ⏳ Replace frontend mock calls with real API calls
4. ⏳ Test end-to-end flow
5. ⏳ Add error handling and loading states
