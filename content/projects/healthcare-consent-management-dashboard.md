---
title: "Healthcare Consent Application"
description: "Full-stack contributions to consent and administrative workflows in an existing healthcare application."
tags: ["React", "TypeScript", "Node.js", "GraphQL", "DynamoDB", "AWS"]
category: "Commercial healthcare application"
group: professional
status: "Historical commercial experience"
role: "Full Stack Engineer"
image: "/images/projects/healthcare-consent-management-dashboard.svg"
imageAlt: "Conceptual illustration of a healthcare application."
featured: true
draft: false
order: 2
sourceVisibility: private
sourceNote: "Public-safe summary of professional experience. Source code, internal architecture, screenshots, and patient information are not shared."
---

## Overview

At Midato Health in 2022, I worked on an existing healthcare consent application as part of a development team. My work covered frontend modernization, administrative workflows, API development, and automated testing.

## My role

- Refactored React and TypeScript state management, using Redux Toolkit, RTK Query, component-local state, and URL search parameters.
- Implemented selected GraphQL queries, mutations, and resolvers for administrative workflows.
- Contributed organization-scoped access checks, pagination, and transactional data operations.
- Led a frontend build-tool migration from Create React App and Webpack to Vite across two applications.

## Engineering decisions

### State management and navigation

Not all state belongs in a global store. Distinguishing shared state from component-local state and navigation state helps make pages easier to maintain and allows relevant views to be bookmarked.

### Application and API boundaries

Administrative workflows require validation and authorization on the API side, not merely UI controls. My contributions covered selected access checks and data operations within the existing application.

### Modernization and testing

The build-tool migration was accompanied by updates to deployment workflows. I also added and maintained tests using the team's existing testing framework.

## Outcome and limitations

I delivered frontend and backend features within an existing commercial application and contributed to its modernization. This summary does not disclose the internal implementation or claim ownership of the entire system.
