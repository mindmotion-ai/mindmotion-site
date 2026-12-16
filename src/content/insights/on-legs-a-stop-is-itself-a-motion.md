---
title: "On legs, a stop is itself a motion"
description: "Cutting the power makes a walking humanoid fall. A robot that balances needs a stop that keeps control, as cars needed anti-lock brakes."
date: 2026-12-15
author: "David Braun"
draft: false
order: 3
hero:
  wide: { src: "/power-cut.webp", width: 1200, height: 600, play: "/power-cut-play.webp", ground: 0.930 }
  narrow: { src: "/power-cut.webp", width: 1200, height: 600, play: "/power-cut-play.webp", ground: 0.930 }
  alt: "A humanoid robot carries a box toward a worker, then locks mid-step, falls toward the worker and drops the box, and the worker steps back."
tags:
  - why-now
  - humanoids
  - safety
---
In the lab where I worked on walking robots, you could tell how far we trusted a robot by where we stood. Beside a new one, someone walked along with hands out, ready to grab it if it tipped. Once it walked well, we stepped back. The farther we stood, the more robust it was.

That picture is about to be turned around. Humanoids are being built to work around people, and the person next to one will not be there to catch it.

## The first steps

In the early 1980s, at the University of Tokyo, Hirofumi Miura and Isao Shimoyama built a small robot that walked as if on stilts. Each foot touched the floor at a single point, so the robot was always tipping, and it caught itself by where it placed the next foot. Marc Raibert later called it "the first walking machine that really balanced actively."

Raibert's own first machine did not walk. It hopped. At Carnegie Mellon, his Leg Laboratory built a machine with a single springy leg. It was held to a plane, so it could fall only forward or back, and it stayed up the way a runner does: by moving. A second machine then hopped free in three dimensions. In 1992, Raibert founded Boston Dynamics.

Honda began slowly. In 1986, its first walking machine, E0, took about five seconds for each step, moving from one stable pose to the next so that it never had to catch itself. Ten years later, in 1996, Honda's P2 became, in the words of IEEE Spectrum, "the first autonomous robot capable of walking without falling."

In university labs, larger bipeds learned to walk in a plane first. In the late 1990s, at MIT, Jerry Pratt's Spring Flamingo walked in a circle at the end of a boom. So did RABBIT, built in France, and MABEL, in Jessy Grizzle's lab at the University of Michigan. The boom held the robot upright from the side. Only forward and back was left to the control, and that was hard enough.

I worked on a biped of that generation, before today's humanoid wave. What it taught me about safety is short. On legs, a stop is itself a motion.

## Walking in three dimensions

Off the boom, a robot can fall any way it likes. For years the answer was a rope overhead, or a person close by. At the trials of the DARPA Robotics Challenge in 2013, the robots worked on safety tethers. At the Finals, in June 2015, the rules said: "There are no safety belays." IEEE Spectrum reported what followed: "Lots of robots fell over, and a bunch of robots fell over multiple times."

But progress continued, and in April 2025, humanoids could already run a half marathon in Beijing, on a track apart from the human runners. Engineers jogged alongside their machines. One robot crashed into a barrier and knocked over an engineer.

A year later, the winning robot found its own way over the same distance in 50 minutes and 26 seconds, faster than the human world record. People ran the same route that day, in separate lanes.

A robot could now outrun people. It was still kept apart from them.

## Now the person stands next to it

Humanoids are now leaving the lab for warehouses and factories. Picture one walking down an aisle with a box in its hands. A worker steps out from behind a shelf, a few steps ahead of it.

The safety system makes the simplest stop there is. It cuts the power to the motors.

On a robot arm bolted to the floor, that would end the story. The arm stops where it is, and the worker walks on.

The humanoid is not bolted to anything. It is mid-step, its weight on one foot, as anyone's is for much of every walk. With the power cut, nothing holds it up. It tips forward, toward the worker, and the box goes first.

This is not a thought experiment. "Bipedal robots require dynamic stability," the IEEE Humanoid Study Group wrote in 2025, "which means that there is always a danger of the system tripping or falling to the ground."

## The red button

Press the red button on a factory machine, and the stop ends the same way: with the power removed. The standards behind it, IEC 60204-1 and ISO 13850, allow no other ending.

The idea underneath is simple. A machine without power comes to rest, and a machine at rest is safe. For a robot that balances, what follows is not rest. It is a fall.

The people who write the rules have seen it. Aaron Prather, who led the IEEE Humanoid Study Group, told MIT Technology Review in June 2025: "In traditional robotics, if something happens, you hit the little red button, it kills the power, it stops. You can't really do that with a humanoid." In November 2026, A3, which develops the American robot safety standards, put it in one sentence: "Remove all power to the actuators and you're actually creating a new hazard."

The roboticist Rodney Brooks gives people a plainer rule for now: "My advice to people is to not come closer than 3 meters to a full size walking robot."

In the lab, standing back was a sign of trust. Here it is a precaution. But these robots are being built to work around people, not three meters away from them.

## We have been here before, with cars

Anyone who has driven an older car on a wet road knows the moment. Something appears ahead. You stamp on the brake. The wheels lock, the car slides, and the steering wheel stops doing anything at all.

The hardest stop was not the safest. A locked wheel grips less than a turning one, and it cannot steer the car.

Driving schools taught people to pump the pedal, at the one moment a driver has the least attention to spare. In 1978, Mercedes-Benz and Bosch put anti-lock brakes into a production car, and the car began to do it for the driver, many times a second.

Anti-lock brakes never brake harder than the driver asks. They only ever brake less. The wheels keep turning, and the driver keeps control.

## How people stop

Watch someone trip on a curb. They do not freeze. They throw a foot forward, maybe two, and a moment later they are standing, a little surprised, and walking on.

Nobody would call that a stop. But it is one: a stop made of motion.

Legged robotics has a name for it. In 2006, Jerry Pratt and colleagues described the capture point: where a walking machine must step to come to rest. In 2012, his group defined capturability as "the ability of a legged system to come to a stop without falling by taking N or fewer steps."

That tells a robot where to step. It does not say how. The how runs in milliseconds: each step placed and each joint driven inside the robot's limits, while the robot is still moving. It is the same kind of work anti-lock brakes do for a wheel.

## The hard part is proof

In Europe, a new machinery regulation applies from 20 January 2027. It requires an emergency stop to "stop the hazardous process as quickly as possible, without creating additional risks." For a robot that balances, the second half of that sentence is the hard one.

The international safety standard for industrial robots that balance, ISO 25785-1, is being written now. It is a committee draft, with a ballot planned for May 2027.

Cutting the power is simple, and what is simple is easy to verify. A stop that keeps control is harder. It has to work while the robot moves, on every floor and with every load, and it has to be shown to fail rarely enough to be certified.

## Back in the aisle

Run the scene again. The same aisle, the same box, the same worker stepping out from behind the shelf.

This time the robot keeps its power. It shortens its step, plants a foot, and stands upright, short of the worker, the box still in its hands. The worker reaches out and takes it.

In the lab, we stepped back from a robot once we trusted it. Around people, no one steps back. The robot has to stop the way a person does: by moving, and staying up.

That stop still has to be proven, on every floor and with every load. It is the work for the runtime safety software that measures, records, and bounds what the robot does, regardless of what the AI decides or how it evolves.
