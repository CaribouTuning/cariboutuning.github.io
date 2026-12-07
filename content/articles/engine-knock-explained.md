---
title: "Engine Knock Explained: What It Is and Why It Kills Engines"
description: What engine knock (detonation) actually is, what causes it, how your ECU's knock sensors react, and why it's the limit every tune runs into.
date: 2026-12-07
category: Tuning
draft: true
---
Every tune eventually runs into the same wall: knock. It's the reason you can't just keep adding timing or boost, and it's one of the main ways a tune goes wrong. Here's what's happening inside the cylinder.

## Normal combustion

When the spark plug fires, a flame front starts at the plug and spreads smoothly across the combustion chamber. Pressure rises in a controlled way and pushes the piston down. The tuner times the spark so peak pressure arrives just after the piston passes top dead centre, where it does the most useful work.

## What knock is

As that flame spreads, it heats and compresses the mixture it hasn't reached yet (the *end gas*). If the end gas gets hot enough under enough pressure, it ignites on its own before the flame arrives. Now two fronts collide, and the pressure spikes sharply instead of rising smoothly.

That spike rings through the engine block, which is where the metallic pinging sound comes from. It's also called *detonation*. Light knock wastes power. Heavy or sustained knock can crack pistons, break ring lands and damage head gaskets and bearings.

## Knock isn't pre-ignition

*Pre-ignition* is different. The mixture lights before the spark fires at all, usually off a hot spot such as a glowing plug tip or a carbon deposit. It's less common and often more destructive, and the ECU can do far less about it, because it isn't a timing problem.

## What causes knock

- **Too much ignition timing.** More advance raises cylinder pressure and temperature.
- **Fuel with too little octane.** Octane rating is a fuel's resistance to knock. Higher octane resists it better.
- **Heat.** Hot intake air, a hot engine and a hot day all push the end gas closer to igniting on its own.
- **Lean mixtures under load.** Less fuel means less cooling.
- **Higher cylinder pressure.** More compression or more boost raises the risk.
- **Carbon deposits.** These can raise effective compression and create hot spots.

## How the ECU fights it

Modern engines, the VQ family included, have knock sensors bolted to the block. They're essentially microphones tuned to knock's frequency. When the ECU hears knock, it retards ignition timing, then slowly adds it back once the knock stops.

That protection is good, but it isn't a licence to ignore knock. Timing being pulled means lost power, and a sensor can mistake other engine noise for knock, or miss real knock. Tuners log knock activity on every run for exactly that reason.

## Why it's the limit every tune hits

Most of the power in a tune comes from ignition timing, and the most useful timing sits just short of where knock begins. Better fuel, cooler air and sensible fueling move that line further out. That's why E85 and intercooling matter so much on boosted builds. A good tune finds the line, then backs off enough to leave a margin for a hot day or a bad tank of fuel.

[ECU Lab](/ecu-lab) models knock the same way, so you can push timing in the simulator, watch knock appear and see what moves it, without putting a real engine at risk. If you're seeing knock in your own logs, [send me the details](/consulting) and I'll take a look.
