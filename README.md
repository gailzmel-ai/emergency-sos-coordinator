# MEDLINK

A research prototype for a GIS-based barangay medical emergency coordination and referral system with SMS notification.

## Project goal

MEDLINK explores how a physical SOS button, location information, and a shared dashboard could help residents communicate with nearby registered medical facilities. The research proposes evaluating location accuracy, facility matching, notification delivery, response time, reliability, and usability.

## Current prototype

- A browser dashboard simulates an SOS from a selected test location.
- A geographic distance calculation ranks fictional facilities by straight-line distance.
- The dashboard displays simulated notification and acknowledgement events.
- An Arduino sketch prints an SOS message when a physical button is pressed.
- Research and evaluation notes are in [docs](docs/).

The dashboard uses fictional data. GPS capture, device-to-web communication, real SMS delivery, facility registration, and clinical referral decisions remain planned work. This prototype has not been validated for emergency use.

## Run locally

Open `index.html` in a browser. Choose a test location, select **Simulate SOS**, and acknowledge the alert to explore the workflow.

To run the calculation tests, install Node.js and run:

```sh
node tests/geo.test.js
```

## Arduino prototype

Open `arduino/sos_button/sos_button.ino` in the Arduino IDE. Connect a push button between digital pin 2 and GND. Open the serial monitor at 9600 baud to observe the SOS message. The sketch currently operates separately from the dashboard.

## Planned work

1. Connect device events to the dashboard in a controlled test environment.
2. Evaluate GPS readings against known reference locations.
3. Verify facility matching using a reviewed facility directory.
4. Evaluate SMS delivery and notification timing with consenting test recipients.
5. Gather feedback from participating healthcare personnel.

## Research status

The research plan describes proposed methods. No measured improvement, clinical effectiveness, deployment, or partner participation is claimed here. Use official emergency channels in a real emergency.
