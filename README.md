# MEDLINK

Hello! This is a research prototype for a GIS-based barangay medical emergency coordination and referral system with SMS notification. It is currently ongoing, and the researchers will be developing MedLink further through sharing it with actual users and documenting real feedback and contributions overtime.

## Project goal

This website explores how a physical SOS button, location information, and a shared dashboard could help residents communicate with nearby registered medical facilities. The capstone proposes evaluating location accuracy, facility matching, notification delivery, response time, reliability, and usability.

## Current prototype

- Simulate SOS alerts from three fictional test locations.
- Rank fictional facilities by straight-line geographic distance.
- Acknowledge and close test alerts, with timestamps for each step.
- Filter activity by status and view session summaries.
- Export test records as CSV for evaluation.
- Retain up to 200 simulated alerts in browser storage when available.
- Run an Arduino sketch that prints an SOS message when a physical button is pressed.

## Run locally

Open `index.html` in a browser. Select a test location and **Simulate SOS**. Acknowledge the alert, then close the test. Use the status filter or export the session to CSV.

For a local web server, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

## Tests

With Node.js installed, run

```sh
node tests/geo.test.js
node tests/workflow.test.js
```

The tests cover distance calculations, facility selection, alert transitions, timestamps, summaries, and CSV output.

## Project structure

- `index.html`, `styles.css`, `app.js` — dashboard interface and interactions
- `geo.js` — geographic distance and nearest-facility calculations
- `workflow.js` — fictional fixtures, alert lifecycle, summaries, and CSV generation
- [Research plan](docs/research-plan.md) and [evaluation guide](docs/evaluation.md)
- `arduino/sos_button/sos_button.ino` — physical button sketch
- `tests/` — calculation and workflow tests

## Arduino prototype

Open `arduino/sos_button/sos_button.ino` in the Arduino IDE. Connect a push button between digital pin 2 and GND. Open the serial monitor at 9600 baud to observe the SOS message. The sketch currently operates separately from the dashboard.

## Planned work

1. Connect device events to the dashboard in a controlled test environment.
2. Evaluate GPS readings against known reference locations.
3. Verify facility matching using a reviewed facility directory.
4. Evaluate SMS delivery and notification timing with consenting test recipients.
5. Gather feedback from participating healthcare personnel.

## Research status and limitations

All dashboard locations, facilities, and SMS events are fictional. The prototype has no live GPS, SMS delivery, or device-to-web connection. Straight-line proximity does not establish facility availability, travel time, or medical suitability. No clinical effectiveness or deployment results are claimed. Use official emergency channels in a real emergency.
