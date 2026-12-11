<h1 align="center"> URL Shortener Web

![vue](https://img.shields.io/static/v1?label=vue&message=3.5.47&color=2d3748&logo=vuedotjs&style=flat-square)
![typescript](https://img.shields.io/static/v1?label=typescript&message=7.0.2&color=2d3748&logo=typescript&style=flat-square)
![vite](https://img.shields.io/static/v1?label=vite&message=8.4.2&color=2d3748&logo=vite&style=flat-square)
![bootstrap](https://img.shields.io/static/v1?label=bootstrap&message=5.3.9&color=2d3748&logo=bootstrap&style=flat-square)
![vue-i18n](https://img.shields.io/static/v1?label=vue-i18n&message=11.4.29&color=2d3748&logo=i18next&style=flat-square)

</h1>

## Table of Contents

- [About](#about)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
  - [Quick Start](#quick-start)
  - [Environment Variables Reference](#environment-variables-reference)
- [Usage](#usage)
  - [Scripts](#scripts)
- [Preview](#preview)

## About

This project is the web client for the [URL Shortener API](https://github.com/laporeon/url-shortener-api). It provides a simple interface to turn long URLs into short ones, optionally choosing when the short link expires.

The client sends the URL (and the optional expiration date) to the API's `POST /shorten` endpoint and shows the generated short link, which can be copied with one click.

**Key features:**

- Short URL generation with an optional expiration date.
- Copy-to-clipboard button and localized expiration date for the generated link.
- Internationalization with English (`en-US`) and Brazilian Portuguese (`pt-BR`).
- API validation and server errors translated to the selected language.
- Loading state, inline field errors and focus management for better accessibility.
- Keyboard accessible language switcher.
- Responsive layout built with Bootstrap.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm
- A running instance of the [URL Shortener API](https://github.com/laporeon/url-shortener-api)

> [!NOTE]
> The API must allow this app's origin in its `ALLOWED_ORIGINS` variable (e.g. `http://localhost:5173` for local development), otherwise the browser will block the requests due to CORS.

## Getting Started

### Quick Start

```bash
npm install                  # Install the dependencies
cp .env.example .env         # Create the local environment file
npm run dev                  # Start the development server
```

The application will be available at `http://localhost:5173`.

### Environment Variables Reference

| Variable     | Required     | Description                                                              |
|--------------|--------------|--------------------------------------------------------------------------|
| VITE_API_URL | **Required** | Base URL of the URL Shortener API (e.g., `http://localhost:8080`)        |

> [!NOTE]
> `VITE_*` variables are embedded in the bundle at build time. Set `VITE_API_URL` in your `.env` file for local development, or in your deployment environment before running `npm run build`.

## Usage

### Scripts

| Command              | Description                                      |
|----------------------|--------------------------------------------------|
| `npm run dev`        | Start the development server                     |
| `npm run build`      | Type-check and build for production              |
| `npm run build-only` | Build for production without type-checking       |
| `npm run preview`    | Preview the production build locally             |
| `npm run type-check` | Run the TypeScript type check                    |
| `npm run lint`       | Lint the code and fix the problems found        |
| `npm run format`     | Format the code with Prettier                    |

## Preview

![](./public/preview.png#encurtei)


[⬆ Back to the top](#-url-shortener-web)
