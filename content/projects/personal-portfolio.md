---
title: "Personal Portfolio & Technical Publishing Platform"
description: "A static portfolio and technical writing platform with Markdown case studies, interactive examples, and automated browser checks."
tags: ["TypeScript", "HonoX", "Vite", "Web Components", "Playwright"]
github: "https://github.com/swantrace/swantrace.github.io"
category: "Independent engineering project"
group: independent
status: "Active personal website"
role: "Platform design and development"
image: "/images/projects/personal-portfolio.svg"
imageAlt: "Conceptual illustration of a static publishing platform."
featured: false
draft: false
sourceVisibility: public
order: 7
---

## Overview

This website combines professional experience, project case studies, and technical writing. The aim is to keep content maintainable and make the site usable even without client-side JavaScript.

## Architecture and decisions

- HonoX and Vite generate static pages for GitHub Pages.
- Markdown frontmatter supplies project and article metadata, with draft filtering and generated sitemap entries.
- Web Components progressively enhance demonstrations, copying, contact, and printing.
- Unit tests and Playwright browser checks support repeatable changes.

## Outcome and limitations

The platform supports technical articles, case studies, and a printable CV. Its interactive examples are intended for trusted authored content, not arbitrary untrusted code. No performance benchmark or security audit is claimed.
