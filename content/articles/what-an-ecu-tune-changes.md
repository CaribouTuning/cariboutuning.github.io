---
title: "What an ECU Tune Actually Changes on a Nissan VQ"
description: What a tuner actually edits in a 350Z, G35 or G37 ECU (fuel, timing, cam timing, throttle and limiters), and why a tune on a stock car makes less than people expect.
date: 2026-12-27
category: Tuning
draft: false
image: /photos/lab-dyno.jpg
imagePos: 50% 40%
imageAlt: A dyno pull in ECU Lab
---
"Just get it tuned." You'll hear it on every forum and at every meet, and almost nobody explains what it means. A tune doesn't add power by itself. It changes the instructions the engine computer follows. That's all it is.

## It's all tables

The ECU reads its sensors: airflow, RPM, throttle, coolant temp, intake temp, the O2 sensors, the knock sensors. Then it looks up what to do in a stack of tables. Most of them have RPM on one side and load on the other. Every cell is a decision. How much fuel. How much spark advance. Where the cams sit.

The factory wrote those tables for everybody. Bad gas, hot days, guys who never change their oil, emissions testing. A tune rewrites them for one car, the parts on it, and the fuel you actually put in it.

## What gets changed

### Fuel

You set the air-fuel ratio the engine aims for everywhere in the map. At cruise it sits near the chemically correct mixture for economy and emissions. At wide open throttle it runs richer. Some of that is for power, and some of it is because the extra fuel keeps the combustion chamber cooler.

If the car's got different injectors or a different intake, this is also where the fuel and airflow numbers get rescaled so the ECU is measuring the truth again.

### Ignition timing

This is where a lot of a tune's power comes from. The mixture takes time to burn, so the plug fires before the piston reaches the top. Get the timing right and peak cylinder pressure lands right where it shoves the piston down hardest. Fire it too early and the engine knocks, and knock breaks parts. A good tune finds the most torque it can get without knock, on the gas you really run.

### Cam timing

VQs have variable valve timing, so the ECU moves the cams around as RPM and load change. Where you put them changes where the engine makes its torque.

### Throttle, limiters and the rest

The 350Z and the G37 are drive-by-wire, so pedal response is just another table. Rev limiter, top speed limiter, sensors and checks that don't apply to the hardware anymore. All of that can be adjusted. Emissions gear still has to be legal where you live.

## Why your stock car won't wake up

A naturally aspirated engine on factory parts is already pretty close to what its airflow allows. A tune can clean up the fuel and timing, especially on better gas, but it can't make the engine move more air.

The real gains show up when the hardware changes. Intake, exhaust, cams, boost. Then the tune gets written to match. That's also why after big parts, a tune isn't optional. It's required.

## How it gets done

Most VQ tunes go through one of the commercial tools that support the platform, either on a dyno or on the street using datalogs. Doesn't matter which. It's the same loop either way. Change a table, make a pull, read the log, change it again.

If somebody's tune skips the logging, walk away.

## Learn it without breaking anything

That change it, pull it, read it loop is exactly what [ECU Lab](/ecu-lab/) lets you practice. Same kind of tables, real pulls, and it tells you why the engine did what it did. Thinking about a tune for your own car and want to know if it's worth it? [Ask me](/consulting/).

## Sources

- [Haltech: VQ35DE engine notes](https://support.haltech.com/portal/en/kb/articles/vq35de-engine) (drive-by-wire throttle and variable cam timing on the VQ35DE)
- [Wikipedia: Nissan VQ engine](https://en.wikipedia.org/wiki/Nissan_VQ_engine) (variable intake cam timing on the VQ35DE, intake and exhaust on later VQs)
- [Wikipedia: Engine control unit](https://en.wikipedia.org/wiki/Engine_control_unit)
- [Wikipedia: Engine knocking](https://en.wikipedia.org/wiki/Engine_knocking) (why ignition advance is limited by knock)
- [HP Academy: Choosing the correct AFR](https://www.hpacademy.com/courses/efi-tuning-fundamentals/air-fuel-ratio-choosing-the-correct-afr/)
