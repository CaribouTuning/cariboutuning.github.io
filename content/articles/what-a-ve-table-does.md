---
title: What a VE Table Actually Does
description: Volumetric efficiency explained without the gatekeeping. What the numbers in a VE table mean, how the ECU fuels off them, and how to correct one from a wideband log.
date: 2026-12-27
category: Engine management
draft: false
image: /photos/ecu-lab.jpg
imagePos: 50% 40%
imageAlt: The VE table in ECU Lab
---
Open up any speed-density tune and the biggest table staring back at you is VE. It's also the table that gets abused the most. People drag cells up and down until the wideband looks right and call it tuned. That works right up until it doesn't.

So let's get straight on what it is.

## Volumetric efficiency

VE is how well the engine fills its cylinders compared to how much they could hold on paper. That's it. It's a percentage.

A 3.5 liter engine sweeps 3.5 liters every two turns of the crank. It never fills all of it. The intake fights it, the valve timing helps or hurts depending on RPM, the exhaust either pulls the cylinder clean or doesn't. VE is the number that sums all that up at a given RPM and load.

A good naturally aspirated engine can get close to 100%, and a well-tuned one can get past it right around the torque peak, where the intake and exhaust are working together. Street engines more often live somewhere in the 70s to 90s. At idle it's nowhere near that.

## How the ECU uses it

A speed-density ECU doesn't measure airflow. It figures it out. It knows manifold pressure, intake air temp, RPM and displacement. The VE table tells it how well the engine is actually breathing at that spot. Put those together and it knows how much air went into the cylinder.

Divide that by your target air-fuel ratio and you've got the fuel it needs. Run that through the injector data and you've got a pulse width.

Read that again, because it's the whole point. **The VE table is not a fuel table.** It's the ECU's picture of how the engine breathes. Get that picture right and the engine hits whatever mixture you ask for, every time.

## Where people go wrong

If you want it richer at wide open throttle, change the target. That's what the lambda or AFR target table is for. Don't bend VE to do it. The moment you do, the ECU's idea of airflow is wrong, and anything else that leans on that number is wrong with it.

Same goes for injectors. If the flow rate or the dead time is off, the error shows up as a lean or rich condition, and it's real tempting to just fix it in VE. Don't. Get the injector data right first. Otherwise your VE table soaks up an error that moves around with fuel pressure and battery voltage, and you'll chase it forever.

## Correcting it from a log

Wideband in, injector data right. Now it's just math. For every cell you've got good steady data in:

`new VE = old VE × (measured AFR ÷ target AFR)`

Say you asked for 13.0 and the wideband read 13.6. The engine got more air than the ECU thought. 13.6 divided by 13.0 is about 1.046, so that cell comes up about 4.6%.

Only correct cells where the engine was sitting steady. Throw out tip-in, throw out decel, throw out anything transient. Smooth the table when you're done, because a real engine doesn't have cliffs between neighboring cells. Then log it again. It takes a few passes. That's normal.

## The factory Nissan ECU

On a stock-ECU 350Z or G37 you won't find a VE table to edit. Those cars meter air with a mass airflow sensor. The job there is getting the MAF scaling right. Same idea though. Give the ECU the truth about how much air is coming in and the fuel takes care of itself.

## Try it before you touch a car

[ECU Lab](/ecu-lab/) has a VE table on a simulated VQ35DE. Knock a cell down 10%, make a pull, and watch what happens to the mixture and the power. Ten minutes of that will teach you more than an hour of reading.

## Sources

- [Wikipedia: Volumetric efficiency](https://en.wikipedia.org/wiki/Volumetric_efficiency) (definition, typical values, VE above 100%)
- [Summit Racing: Volumetric efficiency](https://help.summitracing.com/knowledgebase/article/SR-04741/en-us) (typical street and race VE)
- [HP Academy forum: More than 100% VE on NA engines](https://www.hpacademy.com/forum/efi-tuning/show/more-than-100-ve-on-na-engines)
- [Wikipedia: MAP sensor](https://en.wikipedia.org/wiki/MAP_sensor) (speed-density air calculation)
- [Haltech: VQ35DE engine notes](https://support.haltech.com/portal/en/kb/articles/vq35de-engine)
