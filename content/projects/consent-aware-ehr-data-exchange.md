---
title: "Consent-Aware EHR-to-EHR Data Exchange"
description: "A healthcare interoperability demonstration integrating FHIR patient context, consent decisions, and security labelling."
tags: ["FHIR", "SMART on FHIR", "Medplum", "OAuth 2.0", "Docker"]
category: "Healthcare interoperability demonstration"
group: research
status: "Historical contract demonstration"
role: "Integration and application development"
image: "/images/projects/consent-aware-ehr-data-exchange.svg"
imageAlt: "Conceptual illustration of consent-aware exchange."
featured: true
draft: false
order: 1
sourceNote: "A conceptual summary of team demonstration work, not a clinical production deployment. No internal code, data, or partner-specific configuration is included."
---

## Overview

Healthcare systems need to exchange data while respecting applicable consent and security policies. In my Lead Engineer role at Shift Health Care Task Force (2024–2025), I contributed to a team demonstration exploring how these concerns could be integrated into FHIR-based workflows.

## My role

- Adapted a Medplum SMART on FHIR demonstration with patient context and FHIR retrieval.
- Integrated consent decisions, security labelling, and transaction-based exchange.
- Enhanced notification worker compatibility across FHIR R4/R5-style payloads and server implementations.
- Contributed deployment and configuration work for containerized demonstration environments.

## Conceptual architecture

```text
EHR-facing application
         |
         v
FHIR patient context and resource retrieval
         |
         v
Consent and security policy integration
         |
         v
FHIR transaction-based exchange
```

This is a conceptual representation of the problem, not a diagram of the internal deployment.

## Engineering decisions

A useful demonstration needs to make the application workflow and the policy boundary understandable. Separating FHIR resource retrieval from the consent decision allows the exchange to be considered in context, rather than treating successful retrieval as permission to share.

Different FHIR servers and subscription payloads also require integration-specific handling. Compatibility work included notification processing and security metadata updates.

## Outcome and limitations

The team developed interoperability demonstration workflows connecting FHIR applications and policy-related services. My contribution was application adaptation, integration, and deployment work within that team. This case study does not claim clinical production use, regulatory certification, or full conformance with an interoperability standard.
