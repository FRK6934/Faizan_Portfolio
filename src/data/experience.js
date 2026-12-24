// Source: NIT_Warangal_Resume.pdf. Newest first.

const experience = [
  {
    dates: 'May — Jul 2025',
    role: 'Summer Intern',
    org: 'IIT Guwahati',
    team: 'Department of Chemical Engineering',
    url: null,
    project: 'Element Concentration Monitoring App',
    points: [
      'Built an Android app that acquires, processes and visualizes sensor data from an Arduino-based circuit designed for element concentration measurement.',
      'Integrated the app with the sensing hardware over USB OTG to receive live readings, identify the selected element, and display, plot and log results.',
      'Implemented calibration workflows that convert raw LDR resistance readings into element-specific concentration values for reliable on-site monitoring.',
      'Used Claude Code to debug the Android serial-communication logic and refactor the Arduino switch-case firmware.',
    ],
    stack: ['Android (Java)', 'Arduino C/C++', 'USB OTG Serial', 'Sensor Interfacing', 'Tinkercad'],
  },
]

export default experience
