// Source: NIT_Warangal_Resume.pdf, updated by owner. Newest first.

const experience = [
  {
    dates: 'May – Jul 2025',
    role: 'Summer Intern',
    org: 'IIT Guwahati',
    status: 'Completed',
    team: 'Department of Chemical Engineering',
    url: null,
    project: 'Element Concentration Monitoring App',
    points: [
      'Built an Android app that acquires, processes, and visualizes sensor data from an Arduino-based circuit designed for element concentration measurement.',
      'Integrated the app with the sensing hardware over USB OTG to receive live readings, identify the selected element, and display, plot, and log results.',
      'Implemented calibration workflows that convert raw LDR resistance readings into element-specific concentration values for reliable on-site monitoring.',
      'Used Claude Code to debug the Android serial-communication logic and refactor the Arduino switch-case firmware.',
    ],
    extension: {
      label: 'Ongoing Extension',
      title: 'Predictive Geochemistry & AI Integration',
      points: [
        'Extending the logged sensor pipeline with FastAPI + PostgreSQL/PostGIS to predict naturally occurring co-contaminants (e.g., Mn, Sb, B, U) from measured Fe²⁺, Cr, F⁻, and As concentrations alongside regional field metadata.',
        'Building an atomic-structure similarity engine using elemental descriptors (electronegativity, ionic radii, oxidation states) to surface chemical analogues and guide future reagent/calibration transfer.',
        'Prototyping spatial risk mapping with Gaussian Processes / spatial ML to estimate regional exceedance risk against WHO/BIS thresholds while keeping the hardware positioned as a rapid field-screening tool.',
      ],
    },
    stack: [
      'Android (Java)',
      'Arduino C/C++',
      'USB OTG Serial',
      'Sensor Interfacing',
      'Tinkercad',
      'FastAPI',
      'PostgreSQL/PostGIS',
      'Scikit-learn / XGBoost',
      'Geospatial ML',
    ],
  },
]

export default experience
