---
permalink: /
title: ""
excerpt: ""
author_profile: true
---
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi，我是Yuhang，<a href="https://www.hust.edu.cn/"><img class="svg" src="/images/HUST_logo.svg" width="23pt" alt="华中科技大学校徽"></a> 华中科技大学 电子信息与通信学院大三在读生，会写点有意思的Blog

我的研究兴趣涵盖：

- 视觉-语言-动作模型 (Vision-Language-Action Model)
- 世界动作模型 (World Action Model)
- 真实硬件下的Robotic

<span class='anchor' id='-xl'></span>

# 🎓 学历

- *2024.06 - 至今*, <a href="https://www.hust.edu.cn/"><img class="svg" src="/images/HUST_logo.svg" width="23pt" alt="华中科技大学校徽"></a> 华中科技大学 电子信息与通信学院 学士学位, 湖北武汉

<span class='anchor' id='project-experience'></span>

# 🔬 经历

- 2026.07-至今，[上海创智学院](https://www.sii.edu.cn/) 访问学生，导师：[张翰博 助理教授](https://zhanghanbo.github.io/) Studying
- *2026.03 - 至今*, MAIR GROUP, 导师：[马志远 副教授](https://mazhiyuan2002.github.io/)
- *2025.10 - 2026.02*, [DianRobot 实验室](https://dianrobot.github.io/), 华中科技大学，导师：黑晓军 副教授

<span class='anchor' id='publications'></span>

# 论文 / Publications

{% include publications.html %}
