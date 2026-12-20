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
      title: Latest News
      archive: news/
      archive_label: All news
      text: '{{< news_month_filter >}}'

  - block: papers
    id: featured
    content:
      title: Publications
      archive: publication/
      archive_label: All publications

  - block: experience
    id: experience
    content:
      title: Experience
      date_format: Jan 2006
      items:
        - title: B.Eng. in Computer Science and Engineering
          company: Southern University of Science and Technology (SUSTech)
          company_url: 'https://www.sustech.edu'
          company_logo: sustech
          location: Shenzhen, China
          date_start: '2021-09-01'
          date_end: '2025-07-05'
          description: 'Turing Class, AIMs Lab · Advised by <a href="https://jinzhang-sustech.github.io">Prof. Jin Zhang</a>'
        - title: Visiting Researcher
          company: Johns Hopkins University
          company_url: 'https://www.jhu.edu'
          company_logo: jhu
          location: Baltimore, Maryland
          date_start: '2024-03-23'
          date_end: '2024-08-14'
          description: 'Whiting School of Engineering · Advised by <a href="https://renjiezhao.github.io">Prof. Renjie Zhao</a>'
        - title: Ph.D. Student
          company: Michigan State University
          company_url: 'https://www.msu.edu'
          company_logo: msu
          location: East Lansing, Michigan
          date_start: '2025-08-16'
          date_end: ''
          description: 'Computer Science and Engineering · Advised by <a href="https://cse.msu.edu/~qyan/">Prof. Qiben Yan</a>'

  - block: markdown
    id: projects
    content:
      title: Selected Projects
      archive: project/
      archive_label: All projects
      text: '{{< projects_grid >}}'

  - block: markdown
    id: gallery
    content:
      title: Gallery
      text: '{{< gallery_slider album="life" >}}'

  - block: contact
    id: contact
    content:
      title: Contact
      email: liushe10@msu.edu
      phone: +1 5173155460
      address:
        street: 426 Auditorium Road
        region: East Lansing
        postcode: '48824'
        country: the United States
        country_code: US
      coordinates:
        latitude: '42.7261'
        longitude: '-84.4822'
      contact_links:
        - icon: video
          icon_pack: fas
          name: Zoom Me
          link: 'https://zoom.com'
      autolink: true
    design:
      columns: '1'
---
