# The Division 1 Gear Sets API

A minimal REST API that provides information about gear sets from Tom Clancy's The Division 1. This API is built with Fastify and TypeScript.

## Features

- Get all gear sets
- Get all gear set talents
- Get a specific gear set by ID
- View detailed information about each gear set's bonuses
- CORS enabled for all origins

## API Endpoints

### Get All Gear Sets

```http
GET /gear-sets
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "AlphaBridge",
    "setBonus2": "+100% Health Regen Speed",
    "setBonus3": "+5% Weapon Damage",
    "setBonus4": "Talent: AlphaBridge",
    "setBonus5": "+25% Health Regen, +10% Weapon Damage",
    "setBonus6": "Talent: Improved AlphaBridge"
  },
  ...
]
```

### Get Specific Gear Set

```http
GET /gear-sets/:id
```

**Parameters:**
- `id` (required): The ID of the gear set to retrieve

**Response (Success):**
```json
{
  "id": 1,
  "name": "AlphaBridge",
  "setBonus2": "+100% Health Regen Speed",
  "setBonus3": "+5% Weapon Damage",
  "setBonus4": "Talent: AlphaBridge",
  "setBonus5": "+25% Health Regen, +10% Weapon Damage",
  "setBonus6": "Talent: Improved AlphaBridge"
}
```

**Response (Not Found):**
```json
{
  "error": "Gear set not found"
}
```

### Get Gear Set Talents

```http
GET /gear-sets/talents
```

**Response:**
```json
[
  {
    "id": 1,
    "name1": "AlphaBridge",
    "talent1":
      "If your Primary and Secondary Weapon is of the same category, they share the free talent. All talent requirements are ignored for all weapon talents.",

    "name2": "Improved AlphaBridge",
    "talent2":
      "Inactive personal versions of all Signature Skills are rotating every 6 seconds and can be activated by killing enemy agents or Veteran/Elite NPCs. The Signature Skill that is up on rotation when an enemy is killed is activated for 10 seconds when all primary Stats are balanced between each other. These times are shortened depending on the difference in the ranges of your Primary Attributes. You can no longer manually activate Signature Skills or be affected by Ally Signature skills.",
  },
  ...
]
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

### Running the Server

```bash
npm run dev
# or
yarn dev
```

The server will start on `http://localhost:3003` by default.

## Built With

- [Fastify](https://www.fastify.io/) - Fast and low overhead web framework
- [TypeScript](https://www.typescriptlang.org/) - Typed superset of JavaScript
- [@fastify/cors](https://github.com/fastify/fastify-cors) - CORS plugin for Fastify

## License

This project is open source and available under the ISC License.