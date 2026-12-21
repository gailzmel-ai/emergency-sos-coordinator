# Research plan

## Problem and purpose

The capstone proposes a way to improve communication between barangay residents and medical facilities during emergencies. Incomplete location information and fragmented referrals can make coordination difficult. MEDLINK explores a button-triggered notification workflow with location-based facility matching.

## Proposed workflow

1. A resident activates the physical SOS button.
2. The device obtains a location for the alert.
3. The system identifies a nearby registered facility using geographic data.
4. An SMS notification is sent to the designated recipient.
5. A dashboard presents the alert for coordination and follow-up.

The current browser demo simulates this sequence using fictional locations. The Arduino sketch produces a serial message independently. GPS, SMS, and the device-to-dashboard connection are future work.

## Evaluation questions

- How closely do reported coordinates match a known reference location?
- Does the selected facility match the verified expected facility?
- What fraction of test notifications are delivered successfully?
- How does notification time compare with a defined manual process?
- How do participating healthcare personnel assess clarity and usability?

## Research safeguards

Use informed, voluntary participation for evaluations. Use fictional data in public demonstrations and avoid sending test messages to emergency services. Obtain appropriate permission before collecting participant information or contacting facilities. Report results only after testing.
