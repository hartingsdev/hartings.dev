---
layout: ../../layouts/PostLayout.astro
title: "Seven people, one week, one brainstorming tool"
date: 2022-09-11
description: At the itestra Coding Camp 2022 in Munich we built a brainstorming board that groups ideas by itself. It was my first project in a development team.
---

Anyone who has run a brainstorming session knows the moment when the board is full and somebody has to sort it. At the [itestra](https://itestra.com) Coding Camp 2022 we built a tool that does the sorting: you type in your ideas, and the ones that belong together end up in the same group.

We had one week for it, from 2 to 9 September in Munich. There were 14 students, from TUM and RWTH Aachen among others, and two projects to choose from. Seven of us took this one.

## Deciding what not to build

We started by brainstorming about brainstorming: who does what on such a board, what does an idea look like as data, and which languages do we all know?

Two decisions came out of that. We picked [Flask](https://flask.palletsprojects.com/) for the server and [Vue 3](https://vuejs.org) for the frontend, because that's what the team had experience with. And an idea could only be text at first. Anything else had to wait until the basics worked.

One question stayed open. None of us knew much about machine learning, so we didn't commit to an algorithm on day one.

## My part: the frontend

We split into three groups: machine learning, backend and frontend. I was technical lead for the frontend and wrote code there myself.

The plan didn't survive the week unchanged. The backend moved much faster than the other two groups, so people switched over to where help was needed.

A board like this only works if everyone sees the same thing. When someone adds an idea, or the groups change, it has to show up for everybody right away. So the server has to be able to speak first, and we used [Socket.IO](https://socket.io/) for that. I had never worked with WebSockets before, and hardly with [Tailwind CSS](https://tailwindcss.com/).

## Finding out which ideas belong together

The machine learning group tried several clustering algorithms, including KMeans, DBSCAN and OPTICS. What worked best for our short texts was [fastText](https://fasttext.cc/), which turns words into numbers that reflect their meaning, combined with a Gaussian mixture model that forms the groups.

## What I took home

Until then, I had been the only developer on every project I worked on. Here, seven people worked in one Git repository. That caused some problems, and we solved all of them.

The bigger change was a different one: helping others move forward, and actively asking for help myself.

We presented the result at the end of the week. In between there was a trip to Schliersee, AirHopping and an evening with people from the company. Thank you to my team for a great week. If you're a student and get the chance to join a Coding Camp, go.

---

_I revised this post in December 2026. Five months after the camp I started at itestra as an intern. Today I work there as a Senior Engineer._
