---
title: "What an ECU Tune Actually Changes on a Nissan VQ"
description: A plain-English look at what a tuner edits in a 350Z, G35 or G37 ECU (fuel, ignition timing, cam timing, throttle and limiters) and why a tune on a stock car gains less than people expect.
date: 2026-12-07
category: Tuning
draft: true
---
"Get it tuned" is the most common advice in car culture, and one of the least explained. A tune doesn't add power on its own. It changes the instructions the engine computer follows. Here's what those instructions are.

## The ECU is a set of tables

The engine control unit reads its sensors (airflow, RPM, throttle position, coolant and air temperature, oxygen sensors, knock sensors) and looks up what to do in a set of tables. Most tables have engine speed on one axis and engine load on the other. Every cell is a decision: how much fuel, how much spark advance, where to put the cams.

The factory tables were written for every owner: bad fuel, hot weather, missed oil changes and emissions tests. A tune rewrites them for one car, its parts and its fuel.

## What a tuner edits

### Fuel

The tuner sets the air-fuel ratio the engine aims for under each condition. Cruise runs near the chemically correct ratio for clean emissions and economy. Wide-open throttle runs richer, partly for power and partly because extra fuel cools the combustion chamber. If the car has new injectors or a different intake, the tuner also rescales the fuel and airflow numbers so the ECU's measurements stay accurate.

### Ignition timing

Spark timing is where much of a tune's power comes from. Firing the spark earlier gives the burning mixture more time to push the piston down. Too early and the engine knocks, which can damage it. Good tuning finds the timing that makes the most torque without knock, on the fuel you actually run.

### Cam timing

VQ engines have variable valve timing, so the ECU moves the cams as RPM and load change. Adjusting where the cams sit can shift where the engine makes its torque.

### Throttle, limiters and the rest

The 350Z and G37 use an electronic throttle, so pedal response is a table too. Tuners also commonly adjust the rev limiter and the top-speed limiter, and can turn off sensors and checks that no longer apply to the hardware on the car. Emissions equipment has to stay legal where you live.

## Why a stock car gains less than you hope

A naturally aspirated engine on its factory parts is already close to what its airflow allows. A tune can tighten up fuel and timing, especially on better fuel, but it can't make the engine move more air. The big changes come when the hardware changes (intake, exhaust, cams, forced induction) and the tune is written to match it. That's also why a tune is often required, not optional, after major parts.

## How a tune is written

Most VQ tunes are done with one of the commercial tools that support the platform. They're done either on a dyno or with a road-tuning process that relies on datalogs. Either way, the process is the same loop: change a table, log a run, read what the engine did, change it again. Be wary of any tune that skips the logging.

## Learn it without risking an engine

That edit, run, read loop is exactly what [ECU Lab](/ecu-lab) lets you practise. You edit the same kinds of tables, make a pull, and see why the engine responded the way it did. If you're weighing a tune for your own car and want a straight answer on whether it's worth it, [ask me](/consulting).
