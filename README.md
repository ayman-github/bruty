# Bruty

**Blind SQL injection automation** — extracts data character-by-character using boolean-based queries.

> **Use only on systems you are authorized to test.** Unauthorized access to computer systems is illegal.

## Overview

This tool automates blind SQL injection by:
1. **Discovering length** — brute-forces the length of the target value (e.g., a password)
2. **Extracting value** — iterates through each position and character in the charset to recover the full value

It sends boolean conditions in HTTP requests and infers the correct character based on whether a success indicator appears in the response.

## Requirements

- Node.js (ES modules)
- `node-fetch` (installed via npm)

## Installation

```bash
npm install
```

## Usage

1. **Configure** `config.js` with your target:
   - `url` — target URL
   - `sessionCookie` — valid session cookie string
   - `successIndicator` — string that appears in response when the boolean condition is true
   - `maxLength` — maximum length to try (default: 40)
   - `charset` — characters to try per position (default: lowercase + digits)

2. **Customize payloads** in `extractor.js`:
   - `buildLengthPayload(length)` — boolean condition for length
   - `buildCharacterPayload(position, char)` — boolean condition for character at position

3. **Run**:

```bash
node index.js
```

## Project Structure

| File | Purpose |
|------|---------|
| `index.js` | Entry point: discovers length, extracts value |
| `extractor.js` | Length discovery and character extraction logic |
| `requester.js` | Sends HTTP requests with payload in `TrackingId` cookie |
| `config.js` | Target URL, session, success indicator, charset |

## How It Works

- Payloads are placed in the `TrackingId` cookie.
- Each request tests a boolean SQL condition (length or character).
- If the condition is true, the response includes `successIndicator`.
- The tool iterates until it finds the length and each character of the target value.

## License

Use responsibly and only on authorized targets.
