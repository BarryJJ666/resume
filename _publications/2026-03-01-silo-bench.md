---
title: "Silo-Bench: A Scalable Environment for Evaluating Distributed Coordination in Multi-Agent LLM Systems"
collection: publications
category: conferences
permalink: /publication/silo-bench
authors: '<u><strong>Yuzhe Zhang</strong></u>, Feiran Liu, Yi Shan, Xinyi Huang, Xin Yang, Yueqi Zhu, Xuxin Cheng, Cao Liu, Ke Zeng, Terry Jingchen Zhang†, Wenyuan Jiang†*'
excerpt: 'We propose Silo-Bench, a Role-Free, configurable multi-agent coordination benchmark grounded in communication complexity theory, covering 30 tasks, 3 complexity levels, 3 communication protocols, and 6 agent scales. We conduct 1620 experiments and for the first time quantitatively reveal the Communication-Reasoning Gap in multi-agent LLM systems.'
excerpt_zh: '我们提出 Silo-Bench，一个基于通信复杂度理论的无角色、可配置多智能体协作评测环境，涵盖 30 个算法任务、3 个复杂度等级、3 种通信协议与 6 种智能体规模。通过 1620 组实验，首次定量揭示多智能体 LLM 系统中的"通信-推理鸿沟"（Communication-Reasoning Gap）现象，并提出 RCC 指标对协调开销进行归一化评估。'
date: 2026-05-04
venue: 'ACL 2026 Main Conference'
venue_zh: 'ACL 2026 主会'
paperurl: 'https://arxiv.org/abs/2603.01045'
codeurl: 'https://github.com/jwyjohn/acl26-silo-bench'
---

**Key Contributions:**
- A **Role-Free, configurable** multi-agent coordination benchmark
- Covers **30 algorithmic tasks**, 3 complexity levels (Aggregation / Mesh / Global Shuffle)
- **3 Agent communication protocols** (P2P / BP / SFS) and **6 Agent scales**
- **1620 experiments** on DeepSeek-V3.1, GPT-OSS-120B, Qwen3-Next-80B
- First quantitative measurement of the **Communication-Reasoning Gap**
- Proposes the **RCC metric** for normalized coordination overhead

[\[arXiv\]](https://arxiv.org/abs/2603.01045) [\[Code\]](https://github.com/jwyjohn/acl26-silo-bench)
