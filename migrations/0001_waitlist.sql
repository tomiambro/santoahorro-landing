-- Phase 0 Waitlist & Zero-PII Anonymous Interest Schema (Cloudflare D1)
-- Launch notifications (when user optionally provides an email address)
CREATE TABLE IF NOT EXISTS waitlist_notifications (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    zone TEXT NOT NULL,
    utm_source TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_waitlist_notifications_zone
    ON waitlist_notifications(zone);

-- Zero-PII anonymous neighborhood demand signals (when email is omitted/blank)
CREATE TABLE IF NOT EXISTS waitlist_anonymous_interest (
    id TEXT PRIMARY KEY,
    zone TEXT NOT NULL,
    utm_source TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_waitlist_interest_zone
    ON waitlist_anonymous_interest(zone);
