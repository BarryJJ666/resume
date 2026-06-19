---
title: "CYPHERTURN: A Multi-Turn Benchmark for Conversational Text-to-Cypher Evaluation and the Autonomy Divergence"
collection: publications
category: conferences
permalink: /publication/cypherturn
excerpt: 'Existing Text-to-Cypher evaluations support only single-turn queries and lack context dependency. We construct CYPHERTURN, the first conversational multi-turn benchmark for graph query language generation, covering 721 sessions, 5927 turns, 7 graph schemas, and 13 types of graph dialogue phenomena. We design Guided/Agentic dual evaluation protocols and reveal the Autonomy Divergence phenomenon across 15 large models.'
excerpt_zh: '现有 Text-to-Cypher 评测仅支持单轮查询，缺乏上下文依赖。我们构建首个对话式多轮基准 CYPHERTURN，涵盖 721 个会话、5927 轮交互、7 个图谱与 13 类图对话现象，设计 Guided/Agentic 双评估协议，在 15 个大模型上揭示"自主性偏差"（Autonomy Divergence）现象与误差累积瓶颈。'
date: 2026-05-01
venue: 'Under Review'
venue_zh: '在投'
---

We propose **CYPHERTURN**, the first conversational multi-turn benchmark for graph query language (Cypher) generation.

**Key Contributions:**
- The **first multi-turn conversational benchmark** for Text-to-Cypher evaluation
- Covers **721 sessions**, **5927 turns**, **7 graph schemas**, and **13 types** of graph dialogue phenomena
- **Guided/Agentic dual evaluation protocols** to assess both step-by-step and autonomous performance
- Evaluation of **15 large models** revealing the **Autonomy Divergence** phenomenon and error accumulation bottlenecks
- Demonstrates that state-of-the-art models still fail at fully correct dialogue completion, setting an open challenge
