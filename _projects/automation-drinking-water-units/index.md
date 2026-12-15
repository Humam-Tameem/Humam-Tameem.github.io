---
layout: post
title: PLC and HMI Software for Two Drinking-Water Units at an Oil Refinery
description: >-
  Two drinking-water units (100 and 150 m³/h) at an oil refinery in Baghdad, controlled by a
  redundant Siemens S7-1517H PLC. During site commissioning I found and fixed problems in the
  vendor's PLC program, the operator HMI and the MCC documents, then handed the units over on schedule.
skills:
  - Siemens S7-1500H
  - TIA Portal
  - WinCC HMI
  - PLCSIM Advanced
  - SIMIT
  - Modbus TCP
main-image: /cover.svg
---

## The system
- Two drinking-water units: 100 m³/h and 150 m³/h.
- Redundant Siemens S7-1517H PLC with ET 200SP HA remote I/O.
- WinCC operator HMI, and a Modbus TCP link to the refinery's DCS.

## What I found and fixed
- **PLC program:** the vendor's program was missing conditions from the control philosophy. I rewrote it and added trip, fault and abnormal-operation sequences.
- **Testing:** I tested the new sequences in simulation with PLCSIM Advanced and SIMIT before running them on site, reviewed them with the refinery operators and got them approved by the client's engineer.
- **HMI:** I fixed problems in the operator HMI and issued a revised version (HMI Revision 1).
- **MCC:** I traced why the MCC would not energize and found that the PLC panel documents conflicted with the MCC drawings (missing terminals, no I/O card numbers).

## Result
Both units were commissioned and handed over on schedule, with every software and HMI change logged alongside daily site reports.
