# Evaluation guide

This is a proposed testing procedure. No study results have been collected in this repository.

## Controlled checks

| Measure | Method |
| --- | --- |
| Location accuracy | Compare reported coordinates with a known reference point and record distance in meters. |
| Facility matching | Compare the selected facility with the expected result from a verified test directory. |
| Delivery success | Divide received test messages by attempted messages and report the percentage. |
| Notification time | Record the button activation and receipt timestamps and calculate the difference. |
| Reliability | Count failures and note the conditions of each test. |
| Usability | Ask consenting participants about clarity, ease of use, and suggested improvements. |

## Recording template

Use a non-identifying test ID, test condition, activation time, receipt time, expected facility, selected facility, and outcome. Record missing deliveries explicitly. Summarize timing with descriptive statistics and delivery outcomes with counts and percentages.

## Limitations

The web demo uses straight-line distance. A nearest facility may be unavailable or unsuitable for a particular medical need. Real deployment would require clinical and operational review, validated data, and controlled testing.
