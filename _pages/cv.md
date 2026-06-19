---
layout: archive
title: ""
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<!-- ═══════════════════  ENGLISH  ═══════════════════ -->
<div class="lang-en">

<h1>Curriculum Vitae</h1>

<h2>Education</h2>

<table>
  <thead><tr><th>Period</th><th>Degree</th></tr></thead>
  <tbody>
    <tr>
      <td>2026.09 – (expected)</td>
      <td>
        <strong>Peking University</strong><br>
        M.S. in Software and Microelectronics
      </td>
    </tr>
    <tr>
      <td>2022.09 – 2026.06</td>
      <td>
        <strong>Beijing University of Technology</strong><br>
        B.Eng. in Information Security (Honors Program)<br>
        Rank <strong>1 / 60</strong> &nbsp;·&nbsp;
        National Scholarship 2025 (top 2%) &nbsp;·&nbsp;
        Honor Bachelor's Degree (top 5%)
      </td>
    </tr>
  </tbody>
</table>

<h2>Research Interests</h2>
<ul>
  <li><strong>GUI Agent</strong> — autonomous GUI interaction, action-effect verification, robustness</li>
  <li><strong>LLM Reasoning</strong> — chain-of-thought compression, efficiency, multi-agent coordination</li>
  <li><strong>Agentic RL</strong> — GRPO/DAPO-based training, experience-guided reward, adaptive curricula</li>
</ul>

<h2>Work Experience</h2>

<p>
  <strong>Meituan</strong> — 基础模型平台 &nbsp;|&nbsp;
  <a href="https://zhaopin.meituan.com/web/beidouprogram" target="_blank">北斗人才计划</a> &nbsp;|&nbsp;
  Research Intern &nbsp;·&nbsp; 2026.05 – Present
</p>

<p>
  <strong>Baidu</strong> — SO&amp;BPIT &nbsp;|&nbsp;
  Research-Oriented Intern &nbsp;·&nbsp; 2025.11 – 2026.05<br>
  Led VeriGUI (ACL 2026 Main, SAC Oral); co-led ExpThink (under review).
</p>

<h2>Publications</h2>

<ul>{% for post in site.publications reversed %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>

<h2>Skills</h2>
<ul>
  <li><strong>Programming</strong>: Python, PyTorch, CUDA</li>
  <li><strong>Frameworks</strong>: DeepSpeed, Transformers, vLLM, LangChain, PaddleNLP</li>
  <li><strong>Research</strong>: LLM Fine-tuning (SFT, RLHF, GRPO, DAPO), RAG, Agent Frameworks</li>
  <li><strong>Languages</strong>: Chinese (native), English (professional)</li>
</ul>

</div>

<!-- ═══════════════════  中文  ═══════════════════ -->
<div class="lang-zh">

<h1>个人简历</h1>

<h2>教育背景</h2>

<table>
  <thead><tr><th>时间</th><th>学历</th></tr></thead>
  <tbody>
    <tr>
      <td>2026.09 – （预计）</td>
      <td>
        <strong>北京大学</strong><br>
        软件与微电子学院 · 硕士
      </td>
    </tr>
    <tr>
      <td>2022.09 – 2026.06</td>
      <td>
        <strong>北京工业大学</strong><br>
        信息安全（实验班）· 学士<br>
        排名 <strong>1 / 60</strong> &nbsp;·&nbsp;
        国家奖学金 2025（前 2%）&nbsp;·&nbsp;
        荣誉学士学位（前 5%）
      </td>
    </tr>
  </tbody>
</table>

<h2>研究方向</h2>
<ul>
  <li><strong>GUI Agent</strong> — 自主 GUI 交互、动作效果验证、鲁棒性</li>
  <li><strong>LLM Reasoning</strong> — 思维链压缩、推理效率、多智能体协调</li>
  <li><strong>Agentic RL</strong> — GRPO/DAPO 训练、经验引导奖励、自适应课程</li>
</ul>

<h2>实习经历</h2>

<p>
  <strong>美团</strong> — 基础模型平台 &nbsp;|&nbsp;
  <a href="https://zhaopin.meituan.com/web/beidouprogram" target="_blank">北斗人才计划</a> &nbsp;|&nbsp;
  研究型实习生 &nbsp;·&nbsp; 2026.05 – 至今
</p>

<p>
  <strong>百度</strong> — SO&amp;BPIT &nbsp;|&nbsp;
  研究型实习生 &nbsp;·&nbsp; 2025.11 – 2026.05<br>
  主导 VeriGUI（ACL 2026 主会，SAC Oral）；合作 ExpThink（在投）。
</p>

<h2>发表论文</h2>

<ul>{% for post in site.publications reversed %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>

<h2>技能</h2>
<ul>
  <li><strong>编程</strong>：Python、PyTorch、CUDA</li>
  <li><strong>框架</strong>：DeepSpeed、Transformers、vLLM、LangChain、PaddleNLP</li>
  <li><strong>研究方法</strong>：LLM 微调（SFT、RLHF、GRPO、DAPO）、RAG、Agent 框架</li>
  <li><strong>语言</strong>：中文（母语）、英文（专业）</li>
</ul>

</div>
