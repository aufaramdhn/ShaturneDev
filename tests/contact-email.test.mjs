import assert from "node:assert/strict";
import test from "node:test";

import {
  buildContactEmailMessages,
  sendContactEmails,
} from "../lib/contact-email.ts";

const payload = {
  email: "visitor@example.com",
  message: "Can <b>you</b> help with a dashboard?",
  name: "Visitor <script>",
  subject: "Orbit <Inquiry>",
};

test("contact email messages include admin notification and visitor auto-reply", () => {
  const messages = buildContactEmailMessages(payload, {
    from: "ShaturneDev <no-reply@example.com>",
    to: "owner@example.com",
  });

  assert.equal(messages.admin.from, "ShaturneDev <no-reply@example.com>");
  assert.equal(messages.admin.to, "owner@example.com");
  assert.equal(messages.admin.reply_to, "visitor@example.com");
  assert.match(messages.admin.subject, /Orbit <Inquiry>/);

  assert.equal(messages.visitor.to, "visitor@example.com");
  assert.equal(messages.visitor.from, "ShaturneDev <no-reply@example.com>");
  assert.match(messages.visitor.subject, /Transmission received/);
});

test("contact email HTML escapes visitor-controlled content", () => {
  const messages = buildContactEmailMessages(payload, {
    from: "ShaturneDev <no-reply@example.com>",
    to: "owner@example.com",
  });

  assert.doesNotMatch(messages.admin.html, /<script>|<b>/);
  assert.match(messages.admin.html, /Visitor &lt;script&gt;/);
  assert.match(messages.admin.html, /Orbit &lt;Inquiry&gt;/);
  assert.match(messages.admin.html, /Can &lt;b&gt;you&lt;\/b&gt; help/);
});

test("contact email delivery is skipped when email env is incomplete", async () => {
  let fetchCalled = false;
  const result = await sendContactEmails(payload, {
    env: {},
    fetcher: async () => {
      fetchCalled = true;
      throw new Error("fetch should not run");
    },
  });

  assert.deepEqual(result, {
    reason: "missing-email-env",
    status: "skipped",
  });
  assert.equal(fetchCalled, false);
});
