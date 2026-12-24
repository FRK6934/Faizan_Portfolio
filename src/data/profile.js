// Source: NIT_Warangal_Resume.pdf.
// `tagline` and `about` are drafts written from resume facts. Rewrite them in your own voice.
// Deliberately NOT shown on the site: phone number, roll number, CGPA, college email.

const profile = {
  name: 'Faizan Khan',
  role: 'Software Developer · AI & LLM Apps',
  tagline: 'I build LLM-powered applications and software that talks to real hardware.',
  status: 'B.Tech at NIT Warangal · Graduating 2027',
  availability: '[AVAILABILITY, e.g. "Open to SDE internships and new-grad roles for 2027"]',
  about: [
    'I’m a B.Tech student at NIT Warangal, graduating in 2027. My degree is in Chemical Engineering, but the work I keep coming back to is building software, especially applications built on large language models and apps that interface with physical hardware.',
    'Most recently I built Papeer, a research assistant that uses LangGraph to route every question to retrieval, claim verification or a direct answer, and profiled it with LangSmith to find exactly where latency and cost were going. Before that, as a summer intern at IIT Guwahati, I built an Android app that reads live sensor data from an Arduino over USB OTG and turns it into calibrated concentration readings.',
    'Away from the keyboard, I captained my state’s U-19 football team, and I’m an executive member of the Indian Institute of Metals Student Chapter at NIT Warangal.',
  ],
  links: {
    email: 'faizankhan2@gmail.com',
    github: 'https://github.com/FRK6934',
    linkedin: null, // TODO: add LinkedIn URL (not on resume)
    resume: '/Faizan_Khan_Resume.pdf',
  },
}

export default profile
