# VibeWall — Documentation & Architecture Portal

> Official documentation, system design specifications, performance benchmarks, and REST API reference for **[VibeWall](https://vibewall.me/)** — an anonymous confession, opinion poll, and Q&A platform designed for students.

[![Live App](https://img.shields.io/badge/Live%20Platform-vibewall.me-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://vibewall.me/)
[![Backend Repo](https://img.shields.io/badge/GitHub-VibeWall%20Repository-6366F1?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TornovDutta/VibeWall)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-brightgreen?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Groq LPU](https://img.shields.io/badge/Groq%20LPU-Qwen%203.8%20%2F%20GPT--OSS-F55036?style=for-the-badge)](https://console.groq.com/)

---

## 🌐 Live Platform & Endpoints

- **Production Client Website:** [https://vibewall.me/](https://vibewall.me/)
- **Backend API Base URL:** `http://localhost:8080/api/v3`
- **Interactive Swagger UI:** `http://localhost:8080/api/v3/swagger-ui.html`
- **OpenAPI 3 JSON Spec:** `http://localhost:8080/api/v3/api-docs`

---

## 📖 About This Documentation Site

This React & Tailwind CSS documentation portal provides a comprehensive guide to VibeWall's architecture, load-test performance metrics, security blueprint, and REST API contracts:

- **Overview (`/`)**: Core system capabilities, problem-mitigation audit log, **k6 Backend Performance Report** (summary KPIs, latency distribution, bandwidth & milestones), interactive security blueprint tabs, and full tech stack.
- **Setup Guide (`/setup`)**: Step-by-step developer guide with copyable commands, Groq API key setup, `.env` secret generation (`openssl rand -base64 32/48`), and Docker Compose deployment.
- **API Reference (`/api`)**: Complete interactive catalog of all `/api/v3` endpoints categorized by module (`Authentication`, `Live Wall`, `AI & Vibes`, `Polls`, `Q&A`, `Notifications`, `Confessions`, `Feedback`, `Admin Governance`, and `Telemetry`).
- **Architecture, Performance & Security FAQ (`/docs`)**: Deep dives into Groq LPU multi-model AI moderation + `ContentSafetyFilter`, AI Polish safe reframing, `/rules` enforcement, community reputation (`+5` / `-25` pts, negative auto-ban), AES-256-GCM encryption, 12-hour TTL deletion, and k6 load-test benchmarking.

---

## 📊 Highlighted Backend Performance Baseline (k6)

Evaluated across public API read endpoints (`/feed`, `/polls`, `/qa`) ramping to **50 concurrent virtual users**:

| Metric | Result |
|---|---|
| **Requests Completed** | `4,647` (`0%` HTTP failure rate) |
| **Sustained Throughput** | `25.55 req/s` |
| **Average / Median (P50) Latency** | `571.74 ms` / `520.45 ms` |
| **P90 / P95 Latency** | `641.18 ms` / `756.17 ms` *(well below 3,000 ms threshold)* |
| **Maximum Latency** | `6.51 s` *(outlier isolated for per-endpoint profiling)* |
| **Bandwidth Transferred** | `8.5 MB` received (`47 KB/s` avg) · `316 KB` sent (`1.7 KB/s` avg) |

---

## 🛠️ Main Project Architecture Highlights

| Layer | Technology | Key Characteristic |
|---|---|---|
| **Language** | Java 17 LTS | Clean typed domain models and modern language features |
| **Framework** | Spring Boot 3.5 | Layered MVC, Spring AOP logging, `@ControllerAdvice` error handling |
| **Persistence** | MongoDB Atlas | Ephemeral documents with `@Indexed(expireAfter = "PT12H")` TTL and atomic voting sets |
| **Cache** | Redis | In-memory key-value cache accelerating `/api/v3/feed/` reads |
| **Security** | Spring Security + JJWT + BCrypt | Stateless access tokens + 7-day rotating refresh tokens + Firebase Google OAuth |
| **Encryption** | AES/GCM/NoPadding (256-bit) | Server-side authenticated encryption at rest for confessions & feedback |
| **AI Pipeline** | Groq LPU (`qwen/qwen3.8-27b`, `openai/gpt-oss-120b`) | ~8ms safeguard moderation, multi-model fallback, AI Polish safe reframing, and Vibe Check |
| **Frontend UI** | React 18 + TypeScript + Tailwind CSS 3 | Luminous Glass Bento UI with spring/stagger animations and full dark/light parity |
| **Load Testing** | Grafana k6 | Baseline throughput, percentile latency distribution, and per-endpoint threshold profiling |
| **DevOps** | Docker & Docker Compose | Multi-container orchestration linking backend, Redis, and configs |

---

## 🚀 Running This Documentation Project Locally

### Prerequisites
- Node.js 18+
- npm 9+

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm start
# Opens at http://localhost:3000

# 3. Create production build
npm run build
```

---

## 👨‍💻 Author

Designed and developed by **Tornov Dutta**.  
Repository: [https://github.com/TornovDutta/VibeWall](https://github.com/TornovDutta/VibeWall)  
Live Platform: [https://vibewall.me/](https://vibewall.me/)
