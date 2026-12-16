export type Screen = {
  src: string;
  alt: string;
  caption: string;
};

export const screens = {
  branchSelect: {
    src: "/work/iot/screens/branch-select.png",
    alt: "Branch selection screen listing hospital branches with device counts and critical, warning and normal summaries",
    caption: "Branch selection — pick a location before the numbers appear.",
  },
  dashboard: {
    src: "/work/iot/screens/dashboard.png",
    alt: "Sensor overview dashboard showing 100 connected devices with 40 critical, 25 warning and 35 normal, plus connected building cards",
    caption:
      "Dashboard, building view — 100 devices, 40 critical, 25 warning and 35 normal for the selected branch.",
  },
  dashboardStatus: {
    src: "/work/iot/screens/dashboard-status.png",
    alt: "Sensor overview dashboard in status view showing a list of critical sensors with readings and locations",
    caption:
      "The same dashboard in status view — every critical device surfaced first.",
  },
  floors: {
    src: "/work/iot/screens/floors.png",
    alt: "Building detail screen listing floors with room counts and critical sensor counts, with rooms expanded under a floor",
    caption:
      "Inside a building — floors, rooms and the critical count on each.",
  },
  roomSensors: {
    src: "/work/iot/screens/room-sensors.png",
    alt: "Room screen listing environment sensors with readings, exact location and last-updated timestamp",
    caption:
      "A room’s sensors — readings, exact location and last-updated time.",
  },
  sensorTemperature: {
    src: "/work/iot/screens/sensor-temperature.png",
    alt: "Sensor detail screen with a temperature gauge, current reading, normal range, minimum and maximum values",
    caption:
      "Sensor detail — live temperature gauge, normal range and limits.",
  },
  sensorHumidity: {
    src: "/work/iot/screens/sensor-humidity.png",
    alt: "Sensor detail screen showing a humidity reading in a warning state with a droplet visual and normal range",
    caption: "The same detail layout for humidity, shown in a warning state.",
  },
  historyAlerts: {
    src: "/work/iot/screens/history-alerts.png",
    alt: "Temperature history screen with emergency alerts listing critical events, timestamps and locations",
    caption: "History, alerts tab — what happened, when, and where.",
  },
  historyStatistics: {
    src: "/work/iot/screens/history-statistics.png",
    alt: "Temperature history statistics screen with a trend chart and maximum and minimum markers",
    caption: "History, statistics tab — the same sensor over time.",
  },
  notifications: {
    src: "/work/iot/screens/notifications.png",
    alt: "Notification screen listing critical device offline and low threshold alerts with sensor names, readings and locations",
    caption:
      "Notifications — critical conditions with the reading and location attached.",
  },
  login: {
    src: "/work/iot/screens/login.png",
    alt: "Login screen with email and password fields, a forgot password link and a login button",
    caption: "Sign in — the entry point to the monitoring workspace.",
  },
} satisfies Record<string, Screen>;
