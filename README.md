# Emergency SOS Coordinator

A work-in-progress prototype exploring how a physical SOS button could support emergency coordination.

## What's here

- A browser dashboard that displays simulated SOS alerts.
- An Arduino sketch that prints an SOS message to the serial monitor when a button is pressed.

The dashboard and Arduino sketch are currently separate. Connecting them is a planned next step. This prototype is not designed for real emergency use.

## Try the dashboard

Open `index.html` in a browser and select **Simulate SOS**. Alerts appear in the on-page activity list and disappear when you refresh.

## Arduino sketch

Open `arduino/sos_button/sos_button.ino` in the Arduino IDE. The sketch uses a push button between digital pin 2 and GND with the internal pull-up resistor. Open the serial monitor at 9600 baud to see the message when the button is pressed.

## Planned work

- Connect the button's serial messages to the dashboard.
- Explore how responders could acknowledge alerts.
- Collect feedback on the dashboard's clarity and accessibility.
