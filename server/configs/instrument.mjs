import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://7524ed214c28c6a0616d0f7b223cbdce@o4511313741545473.ingest.de.sentry.io/4511313761468496",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});
