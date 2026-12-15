---
layout: post
title: BMS Design and Software for a Pharmaceutical Factory
description: >-
  Design, software and integration of a Siemens Desigo building management system (BMS) for a
  pharmaceutical factory in Iraq: AHU control programs on Desigo PXC4 controllers, Desigo CC
  graphics and reporting, and the links between the BMS and the plant's equipment panels.
skills:
  - Siemens Desigo CC
  - Desigo PXC4
  - ABT Site
  - Desigo CC API
  - Power BI
  - System integration
main-image: /cover.svg
---

## What I worked on
- Worked on the BMS design for the plant-wide proposal.
- Programmed the air handling unit (AHU) control logic in ABT Site, building one tested AHU program and reusing it across all units.
- Built a Desigo CC graphic template that gives each AHU its own page, with Advanced Reporting at 15-minute intervals.
- Integrated the BMS with the AHU starter panels and room sensors, and wrote the termination schedules between the DDC panels and the equipment panels.

## In progress
- A tool that copies a tested AHU program to the other controllers through ABT Site's API, keeping each controller's own I/O addresses.
- A Power BI report that pulls each AHU's temperature trends from the Desigo CC web API.
