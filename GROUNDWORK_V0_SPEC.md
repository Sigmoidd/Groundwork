# Groundwork V0 Safety And Product Spec
## Public Civic Map, Hosted Events, And Privacy-Preserving Trust
### Draft - May 2026

---

## 1. North Star

Groundwork helps people coordinate around places, resources, and hosted events
without exposing people as targets.

Groundwork is not a people-finder. It is not an identity registry. It is not a
case-management system. It is not a public attendance list. It is not a social
network at launch.

The V0 rule:

```txt
Help should be easier than harm, and harm should not scale.
```

Groundwork may remember capabilities, event context, and resource facts. It
must not build biographies, vulnerability labels, or permanent suspicion files.

---

## 2. Product Shape

V0 has four main surfaces:

1. Public civic map
2. Hosted community events
3. Device/contact-card continuity
4. Partner-assisted recovery and trust

Private social features are intentionally limited. Users do not become reachable
because they are nearby. Users become reachable only after shared, bounded,
hosted context and mutual consent.

---

## 3. Launch Defaults

V0 ships with conservative defaults:

- Anyone can browse the public map.
- Anyone can add or update public resource pins.
- Status updates attach to pins, events, or tasks, not live people.
- Events are created only by partners or manually approved organizers.
- Reconnects are off by default.
- No live nearby-user map exists.
- No attendee list exists.
- Attendance counts are fogged unless operationally needed.
- Direct messages to strangers are not available by default.
- Partner recovery proves access, not identity.
- SMS recovery is optional and treated as a convenience rail, not identity.

Current implementation slice:

- Unknown event organizers create review submissions instead of public event
  pins.
- Partner/manually approved organizers can publish hosted event pins.
- Hosted event cards show fogged attendance labels, not attendee lists.
- Relay-gated browser geofence claims can issue low-assurance attendance
  credits without publishing a roster or storing exact coordinates.
- Event status updates attach to event objects, not live people.

---

## 4. Core Ethical Boundaries

Groundwork should know:

- A contact card exists.
- A contact card can receive messages at a contact code.
- A contact card has valid attendance credits or recovery capability.
- A resource pin was updated.
- A safety gate should slow or block a specific action.
- A token was used once.

Groundwork should not know:

- Legal name.
- Government identity.
- Raw phone number long-term.
- Shelter status.
- Housing status.
- Case notes.
- Exact personal location history.
- Full attendance history.
- Public attendee rosters.
- Why a person needed recovery.
- Which partner helped a person, unless operationally required and private.

Internal shorthand:

```txt
Capabilities, not biographies.
Context, not surveillance.
Recovery, not identity.
Friction, not dossiers.
```

---

## 5. Event And Trust Lanes

Groundwork uses separate data lanes.

### 5.1 Public Lane

Used for public civic records:

- Resource pins
- Resource confirmations
- Accessibility notes
- Public event listings
- Public job or stewardship requests
- Public object-based status updates

Must not contain:

- Private messages
- Private group notes
- Attendance rosters
- Personal live locations
- Vulnerability labels
- Recovery details
- Safety report narratives

### 5.2 Private Lane

Used for recipient-scoped records:

- DMs
- Group-scoped pins
- Private crew notes
- Private event coordination

Private lane records are read only through the recipient inbox. They are never
returned from public feeds, exports, streams, or public mirrors.

### 5.3 Identity Lane

Used for contact cards:

- Alias
- Contact code
- Trust phrase hash
- Optional coarse home sector
- Last contact-card update

The identity lane does not store recovery words, secrets, raw phone numbers,
legal identity, exact home location, or partner case context.

### 5.4 Proof Lane

Used for limited proofs:

- Attendance credits
- Capability tokens
- Partner recovery tokens
- Replay/nullifier records

Proofs unlock actions. They do not create public labels.

### 5.5 Safeguard Lane

Used for minimal anti-abuse controls:

- Rate-limit counters
- Token replay records
- Action-scoped cooldowns
- Reported event IDs
- Reason classes
- Expiration timestamps

The safeguard lane must not become a global user score or permanent dossier.

---

## 6. Contact Cards And Device Passes

A contact card is the durable pseudonymous identity in Groundwork.

Everyday language:

- Contact card
- Contact code
- Device pass
- Recovery words
- Trust phrase

Avoid user-facing language:

- Public key
- Private key
- Wallet
- Cryptographic identity

Device passes allow cross-device continuity. A device pass restores:

- Contact card
- Contact code
- Relays
- Saved contacts
- Group spaces

A device pass is private. It should be treated like a house key. Losing it may
allow someone else to use the same contact card.

V0 does not promise perfect theft resistance. V0 prioritizes understandable
recovery and clear warnings over crypto-native UX.

---

## 7. Partner And SMS Recovery

Groundwork uses two recovery rails.

### 7.1 SMS Recovery

SMS proves:

```txt
This person can receive a code at this phone number right now.
```

SMS does not prove:

```txt
This phone number is the person.
This person is safe.
This person is legally identified.
```

Rules:

- SMS is optional.
- SMS is removable.
- Raw phone numbers should not be stored long-term.
- Store salted hashes or provider references where possible.
- SMS does not publicly raise status.
- SMS should not be required for vulnerable users.

### 7.2 Partner Recovery

Partner tokens prove:

```txt
A trusted partner helped restore or bootstrap platform access.
```

Partner tokens do not prove:

```txt
The user's legal name.
The user's housing status.
The user's case history.
The user's safety.
```

Partners such as community papers, outreach groups, venues, libraries,
neighborhood organizations, or service providers may issue limited-use recovery
tokens.

Partner token rules:

- Short-lived.
- One-time use where possible.
- Scoped to recovery or onboarding.
- No partner case notes.
- No public partner label on the contact card.
- No vulnerability class in the token.

---

## 8. Organizer Model

V0 organizers are not self-serve.

Allowed organizer sources:

1. Approved partners.
2. Manually approved organizer submissions.

Organizer capability allows:

- Creating hosted events.
- Displaying organizer QR codes.
- Issuing attendance credits.
- Posting event status updates.
- Managing event channels where enabled.

Organizer capability does not allow:

- Seeing global user histories.
- Seeing unrelated attendance histories.
- Labeling users as vulnerable.
- Exporting attendee lists.
- Issuing permanent trust scores.

Organizer approval should grow slowly. Early growth should be boring,
relationship-based, and revocable.

---

## 9. Hosted Events

Events are the first social context in Groundwork.

V0 event fields:

- Event title
- Organizer
- Place or coarse location
- Time window
- Public notes
- Resource needs
- Reconnect policy
- Sensitivity policy
- Capacity policy

V0 event rules:

- No public attendee list.
- No live "who is here" list.
- No demographic or vulnerability counts.
- No exact private gathering location unless organizer policy allows it.
- Sensitive events default to stricter fog and no reconnects.
- Organizers can turn reconnects off.

Events can exist without social graph features.

---

## 10. Attendance Credits

Attendance credits are privacy-preserving proof that a contact card participated
in a hosted context.

V0 implements attendance through the relay, not through organizer labor or QR
codes. The static site asks the browser for location, checks the event geofence
locally, and submits a proof envelope to the relay. The relay stores a
single-use nullifier and credit metadata, not exact coordinates.

The V0 proof suite is:

```txt
browser-geofence-v0
```

This suite is private and useful for friction, but spoofable. It is explicitly
low assurance. The relay API reserves future suites:

```txt
native-attested-geofence-v1
zk-geofence-v1
```

Those future suites should raise assurance without changing the product flow.

Attendance credits should prove:

```txt
This contact card holds a valid attendance credit for this event context.
The credit is fresh enough.
The credit has not already been spent for this action.
The proof does not expose legal identity or public attendance history.
```

Attendance credits should not prove publicly:

```txt
This person was at this place at an exact minute.
This person attends this kind of event often.
This person is part of a vulnerable group.
This person is safe.
```

### 10.1 Organizer QR Codes

Organizer QR codes are not the V0 attendance root. They are reserved as a
possible secondary fallback because screenshots, forwarding, and coercive scans
can create abuse paths.

Preferred QR properties:

- Generated by approved organizer.
- Scoped to one event.
- Short expiration.
- Rotates during event if feasible.
- Can issue a check-in credit.
- May optionally issue an end-of-event credit.

QR threat: forwarding screenshots.

Mitigations:

- Rotating QR codes.
- Short validity windows.
- Event time windows.
- Organizer approval for sensitive events.
- Multiple attendance credits required before social unlocks.
- Reconnects remain mediated and limited.

### 10.2 Attendance Counts

Attendance data is operational data, not social proof.

Unknown public viewers see foggy labels:

- Gathering planned
- Host is coordinating
- Small group expected
- Community turnout likely
- Capacity limited

Known or eligible viewers may see coarse buckets:

- A few
- Some
- Many
- Near capacity

Organizers may see operational counts for their own events.

Never show:

- Exact public attendance count to unknown viewers.
- Demographic attendance counts.
- Vulnerability-inferable counts.
- Live attendee identities.
- Lists of who checked in.

---

## 11. Context-Before-Contact

Groundwork does not introduce strangers because they are nearby.

Private contact requires context.

Allowed contexts:

- Saved contact phrase.
- Shared approved group.
- Shared hosted event after the event ends.
- Expiring invite.
- Partner/organizer-mediated channel.
- Mutual opt-in.

No context means no direct access.

### 11.1 Reconnects

Reconnects are disabled by default in V0.

When enabled in pilot:

- Event must be hosted by approved organizer.
- Event must have ended.
- Both people must have opted into reconnects for that event.
- No attendee browsing.
- Sender gets limited request count.
- Recipient can accept, ignore, or block quietly.
- Sender does not learn whether the request was ignored, blocked, unseen, or
  ineligible.
- Reconnect windows expire.

Pilot threshold recommendation:

```txt
3 attendance credits from at least 2 approved organizers
```

This threshold unlocks only limited reconnect requests, not open social access.

---

## 12. Status Updates

V0 status updates attach to objects, not live people.

Allowed:

- Pin status
- Event status
- Group task status
- Resource need status

Examples:

- Fountain works today.
- Outlet unavailable.
- Event moved inside.
- Cleanup crew needs bags.

Avoid:

- I am here.
- I am alone.
- I sleep nearby.
- Come meet me now.

No personal live status in V0.

---

## 13. Behavioral Safeguards

Groundwork should moderate actions, not identities.

Good safeguard outputs:

```txt
This contact card cannot DM new contacts for 1 hour.
This invite is paused.
This group requires organizer approval.
This event reconnect window is closed.
This token was already used.
```

Bad safeguard outputs:

```txt
This person is dangerous.
This person is vulnerable.
This person is low-trust.
This person is unhoused.
```

V0 heuristics:

- High DM volume.
- Repeated invite attempts.
- Repeated join attempts across groups.
- Duplicate message patterns.
- Token replay attempts.
- Repeated reports on the same event or message.
- New contact cards attempting high-volume private actions.

V0 actions:

- Cooldown.
- Require fresh proof.
- Require organizer approval.
- Block action temporarily.
- Hide or queue public update for review.
- Escalate serious reports to human review.

V0 must not ship a global visible reputation score.

---

## 14. Reports And Serious Harm

Reports attach to events or messages, not biographies.

Report record should include:

- Reported event ID.
- Reason class.
- Time bucket.
- Reporter proof class or blinded receipt.
- Expiration policy.

Report record should not include by default:

- Long narrative.
- Legal identity.
- Partner case notes.
- Exact location history.
- Public labels.

Serious harm reports require human review. Automated systems can contain an
action temporarily, but they should not permanently brand a person.

---

## 15. Admin Surface

The admin surface is the most dangerous surface.

V0 admin tools may show:

- Event moderation queue.
- Reported event/message IDs.
- Action-scoped cooldowns.
- Organizer approval submissions.
- Partner token issuance logs.
- Aggregate relay health.

V0 admin tools must not show:

- Full user dossiers.
- Full relationship graphs.
- Full attendance histories.
- Vulnerability labels.
- Partner case notes.
- Exact home locations.
- Raw phone numbers.
- Public/private key material.

Admin access should be small, logged, and boring.

---

## 16. Retention And Expiry

Default retention posture:

- Public civic records can persist.
- Private messages should have deletion or expiry options.
- Attendance proofs should be spent, summarized, or expired.
- Safeguard counters should expire quickly.
- Partner recovery tokens should expire quickly.
- SMS recovery references should be removable.
- Reports should expire or reduce to minimal containment records after review.

If a record would endanger someone if leaked, it should either:

1. Not exist.
2. Expire quickly.
3. Be blinded or aggregated.
4. Stay with a partner outside Groundwork.

---

## 17. V0 Non-Goals

V0 must not build:

- Nearby users map.
- Public attendee lists.
- Live user location sharing.
- Public trust badges for vulnerability.
- Global reputation scores.
- Partner labels on user profiles.
- Legal identity verification.
- Self-serve organizer creation.
- Open stranger DMs.
- Public blocklists.
- Admin profile timelines.
- Relationship graph explorer.

---

## 18. Open Questions

1. What is the exact organizer approval form?
2. What partner token format is acceptable for nontechnical partners?
3. Should organizer QR codes rotate every 30, 60, or 90 seconds?
4. Should sensitive events hide exact location until a time window opens?
5. What event types default reconnects off permanently?
6. What is the minimum age policy?
7. What is the SMS vendor boundary and deletion policy?
8. How do users revoke a device pass after suspected theft?
9. What is the human review process for serious reports?
10. What records are destroyed when a group space is closed?

---

## 19. Plain-Language Doctrine

Groundwork helps people find water, shade, restrooms, outlets, useful events,
trusted organizers, and real ways to help.

Groundwork does not help strangers find vulnerable people.

Groundwork does not make attendance into surveillance.

Groundwork does not make recovery into identity.

Groundwork does not make safety into a dossier.

Groundwork grows slowly because people are real.
