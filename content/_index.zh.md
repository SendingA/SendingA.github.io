---
title: ''
date: 2022-10-24
type: landing

sections:
  - block: about.biography
    id: about
    content:
      username: admin

  - block: markdown
    id: news
    content:
      title: 最新动态
      archive: news/
      archive_label: 全部动态
      text: '{{< news_month_filter >}}'

  - block: papers
    id: featured
    content:
      title: 学术论文
      archive: publication/
      archive_label: 全部论文

  - block: experience
    id: experience
    content:
      title: 经历
      date_format: 2006年1月
      items:
      - title: 计算机科学与工程学士
        company: 南方科技大学
        company_url: https://www.sustech.edu
        company_logo: sustech
        location: 中国深圳
        date_start: '2021-09-01'
        date_end: '2025-07-05'
        description: 在南方科技大学主修计算机科学与工程，师从<a href="https://jinzhang-sustech.github.io" target="_blank"><strong>Jin Zhang 教授</strong></a>。
      - title: 访问研究员
        company: 约翰斯·霍普金斯大学
        company_url: https://www.jhu.edu
        company_logo: jhu
        location: 马里兰州巴尔的摩
        date_start: '2024-03-23'
        date_end: '2024-08-14'
        description: 在怀廷工程学院计算机科学系担任访问研究员，师从<a href="https://renjiezhao.github.io" target="_blank"><strong>Renjie Zhao 教授</strong></a>。
      - title: 博士研究生
        company: 密歇根州立大学
        company_url: https://www.msu.edu
        company_logo: msu
        location: 密歇根州东兰辛
        date_start: '2025-08-16'
        date_end: ''
        description: 在工程学院计算机科学系攻读博士学位，师从<a href="https://cse.msu.edu/~qyan/" target="_blank"><strong>Qiben Yan 教授</strong></a>。

  - block: markdown
    id: projects
    content:
      title: 精选项目
      archive: project/
      archive_label: 全部项目
      text: '{{< projects_grid >}}'

  - block: markdown
    id: gallery
    content:
      title: 相册
      text: '{{< gallery_slider album="life" >}}'

  - block: contact
    id: contact
    content:
      title: 联系
      email: liushe10@msu.edu
      phone: +1 5173155460
      address:
        street: 426 Auditorium Road
        region: East Lansing
        postcode: '48824'
        country: 美国
        country_code: US
      coordinates:
        latitude: '42.7261'
        longitude: '-84.4822'
      contact_links:
      - icon: video
        icon_pack: fas
        name: 通过 Zoom 联系我
        link: https://zoom.com
      autolink: true
    design:
      columns: '1'
---

