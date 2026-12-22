CREATE TABLE IF NOT EXISTS apk_daily (
  day TEXT NOT NULL,
  version TEXT NOT NULL,
  requests INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(day,version)
);
CREATE TABLE IF NOT EXISTS first_launch (
  receipt TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  channel TEXT NOT NULL,
  build INTEGER NOT NULL,
  kind TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS launch_day ON first_launch(day);
CREATE VIEW IF NOT EXISTS daily_report AS
  SELECT day, version AS release, 'website' AS channel, 'APK requests' AS metric, requests AS total FROM apk_daily
  UNION ALL
  SELECT day, CAST(build AS TEXT), channel, kind, COUNT(*) FROM first_launch GROUP BY day,build,channel,kind;
