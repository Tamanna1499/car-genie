# CarGenie Recommendation Engine - Rule Definition

This document defines the rule-based recommendation system for CarGenie. User answers from 4 guided questions are mapped to car dataset fields to rank recommendations.

## User Inputs

1. Intent: `first_car` / `family_car` / `upgrade` / `frequent_traveller`
2. Usage: `daily_commute` / `family_trips` / `long_drives`
3. Budget: selected price range
4. Priority: `safety` / `low_running_cost` / `comfort` / `performance`

## Recommendation Flow

1. Remove cars outside budget.
2. Score cars based on lifestyle fit.
3. Apply user priority weights.
4. Add reliability and review score.
5. Sort and return top matches.

## Intent Mapping Rules

### First Car

- High importance: safety, reliability, affordability
- Fields: `global_ncap_safety_rating`, `airbags`, `esc`, `reliability_score`, `price_lakh_inr`

### Family Car

- High importance: safety, space, comfort
- Fields: `seating_capacity`, `boot_space_litres`, `global_ncap_safety_rating`

### Upgrade

- High importance: features, comfort, performance
- Fields: `power_bhp`, `torque_nm`, comfort features, `reliability_score`

### Frequent Traveller

- High importance: comfort, luggage, highway ability
- Fields: `boot_space_litres`, `mileage_kmpl`, `power_bhp`, `cruise_control`

## Usage Mapping Rules

### Daily Commute

- Prefer higher mileage, lower service cost, reliable cars

### Family Trips

- Prefer more seats, more boot space, safer cars

### Long Drives

- Prefer comfort, boot space, better power and stability

## Priority Mapping Rules

### Safety

- `global_ncap_safety_rating`, `airbags`, `esc`

### Low Running Cost

- `mileage_kmpl`, `fuel_type`, `avg_service_cost_index`

### Comfort

- `seating_capacity`, `boot_space`, `sunroof`, `touchscreen`, `cruise_control`

### Performance

- `power_bhp`, `torque_nm`

## Scoring Example

Each car starts with score 0.

- Budget match: +40
- Lifestyle match: +30
- Priority match: +20
- Reliability/reviews: +10

Highest scoring cars are returned.

## Recommendation Explanation

The result should include a reason, for example:

> Recommended because it fits your budget, matches your family needs, and provides strong safety features.
