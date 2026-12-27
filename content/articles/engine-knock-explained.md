---
title: "Engine Knock Explained: What It Is and Why It Kills Engines"
description: What engine knock (detonation) really is, what causes it, how your ECU's knock sensors react, and why it's the wall every tune runs into.
date: 2026-12-27
category: Tuning
draft: false
image: /photos/lab-spark.jpg
imagePos: 50% 50%
imageAlt: An ignition timing map in ECU Lab, shown in 3-D, with the advisor reporting it is within the knock limit
---
Every tune runs into the same wall sooner or later. Knock. It's the reason you can't keep throwing timing or boost at an engine, and it's one of the main ways a tune goes bad. So let's look at what's actually going on in the cylinder.

## When it's working right

The plug fires and a flame starts right at the plug. It spreads across the chamber smooth and controlled, pressure builds, and the piston gets pushed down. You time that spark so peak pressure shows up just after top dead center. That's where it does the most work.

## What knock is

As the flame moves across the chamber, it's squeezing and heating the mixture it hasn't gotten to yet. That's the end gas. Get the end gas hot enough under enough pressure and it lights off on its own before the flame ever gets there.

Now you've got two flame fronts slamming into each other. Instead of pressure building smooth, it spikes.

That spike rings through the block, and that's the ping you hear. Some people call it detonation. A little bit costs you power. A lot of it, or knock that keeps going, cracks pistons, breaks ring lands and takes out head gaskets and bearings.

## Knock isn't pre-ignition

Pre-ignition is a different animal. The mixture lights before the plug even fires, usually off a hot spot like a glowing plug tip or a chunk of carbon. It's less common and usually does more damage. And the ECU can't do much about it, because it isn't a timing problem.

## What causes it

Too much timing. More advance means more pressure and more heat in the cylinder.

Not enough octane. Octane is just how well the fuel resists knock. Higher octane holds off longer.

Heat. Hot intake air, a hot engine, a hot day. They all push the end gas closer to going off on its own.

Running lean under load. Less fuel means less cooling.

More cylinder pressure. More compression, more boost, more risk.

Carbon buildup. It bumps the effective compression and gives you hot spots.

## What the ECU does about it

Modern engines, VQs included, have knock sensors bolted to the block. Think of them as microphones listening for knock's frequency. When the ECU hears it, it pulls timing, then slowly adds it back once things settle down.

That's good protection. It isn't permission to ignore knock. Pulled timing means lost power, and a sensor can mistake other engine noise for knock or miss the real thing. That's why you log knock on every single pull.

## Why every tune hits this wall

A lot of a tune's power comes from timing. You're after the timing that makes the most torque, but on a lot of engines, especially on pump gas or under boost, knock shows up before you get there. So knock sets the limit. Better fuel, cooler air and good fueling push that limit further out. That's why E85 and intercooling make such a big difference on boosted cars.

A good tune finds the line, then backs off and leaves some room for a hot day or a bad tank of gas.

[ECU Lab](/ecu-lab/) models knock the same way, so you can push timing in the sim, watch knock show up and figure out what moves it without risking a real engine. Seeing knock in your own logs? [Send me the details](/consulting/) and I'll take a look.

## Sources

- [Wikipedia: Engine knocking](https://en.wikipedia.org/wiki/Engine_knocking) (end-gas autoignition, pre-ignition, knock sensors and timing retard)
- [Wikipedia: Octane rating](https://en.wikipedia.org/wiki/Octane_rating)
- [HP Academy: Choosing the correct AFR](https://www.hpacademy.com/courses/efi-tuning-fundamentals/air-fuel-ratio-choosing-the-correct-afr/) (richer mixtures to control knock under boost)
