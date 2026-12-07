---
title: What a VE Table Actually Does
description: Volumetric efficiency explained without the gatekeeping — what the numbers in a VE table mean, how the ECU uses them to fuel the engine, and how to correct one from a wideband log.
date: 2026-12-07
category: Engine management
draft: true
---
Open almost any speed-density tune and the biggest table in it is the VE table. It's also the one people change most often without knowing what it represents. Here's what it is, how the ECU uses it, and how to correct it properly.

## Volumetric efficiency, in one sentence

Volumetric efficiency (VE) is how much air an engine actually gets into the cylinder compared with how much it could hold in theory, written as a percentage.

A 3.5-liter engine sweeps 3.5 liters of volume every two revolutions. It never fills all of it perfectly. Intake restriction, valve timing, exhaust scavenging and the speed of the air all change how well the cylinder fills at each RPM and load. VE is the number that describes that.

A good naturally aspirated engine can approach or slightly pass 100% near its torque peak, thanks to intake and exhaust tuning. At idle and light throttle it's much lower.

## How the ECU uses it

On a speed-density system, the ECU doesn't measure airflow directly. It works it out from what it can measure:

- **Manifold pressure (MAP)** — how dense the air in the intake is
- **Intake air temperature (IAT)** — colder air is denser
- **RPM** — how many times per second the cylinders fill
- **Displacement** — how big the cylinders are
- **VE** — how well they actually fill at this RPM and load

From those it calculates the mass of air going into each cylinder. It divides that by the target air-fuel ratio to get the fuel needed, then uses the injector data to turn that into an injector pulse width.

So the VE table isn't a fuel table. It's the ECU's model of the engine's breathing. If that model is right, the engine hits whatever air-fuel ratio you ask for.

## What it isn't

Two common mistakes:

1. **Using VE to change the mixture.** If you want the engine richer at wide-open throttle, change the target AFR (lambda) table. Bending the VE table to make it richer means the ECU's air model is now wrong, and everything that depends on it is wrong with it.
2. **Fixing injector problems in the VE table.** If the injector flow rate or dead time (latency) is wrong, the error shows up as a lean or rich mixture, and it's tempting to "fix" it in VE. Get the injector data right first, or the VE table ends up soaking up errors that change with fuel pressure and battery voltage.

## Correcting a VE table from a log

With a wideband oxygen sensor and correct injector data, the correction is simple arithmetic. For each cell you have good data in:

`new VE = old VE × (measured AFR ÷ target AFR)`

If the target was 13.0 and the wideband read 13.6, the engine got more air than the ECU thought. 13.6 ÷ 13.0 is about 1.046, so that cell's VE goes up by about 4.6%.

A few rules that save time:

- Only correct cells you have steady data in. Ignore transients, tip-in and decel.
- Smooth the table afterwards. Real engines don't have sharp steps between neighbouring cells.
- Make a few passes. Each pass gets closer.

## What about Nissan's factory ECU?

The factory ECUs on the 350Z and G37 meter air with a mass airflow (MAF) sensor instead, so there's no VE table to edit on a stock-ECU tune. The equivalent job there is getting the MAF scaling right. The idea is the same: give the ECU an accurate picture of how much air is coming in, and let the fuel follow.

## Try it without risking an engine

[ECU Lab](/ecu-lab/) has a VE table you can edit on a simulated VQ35DE. Pull a cell down 10%, make a pull on the dyno, and watch what the mixture and power do. It's the fastest way to make the idea stick.
