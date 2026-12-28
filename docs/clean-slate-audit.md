# Clean-slate rebuild: source audit notes

## Working boundary

- Production/reference branch: `main` (left unchanged).
- Replacement work branch: `rebuild/estate-architecture`.
- The replacement is a new Vite + React + TypeScript application. The legacy `index.html` is not imported, wrapped, or used as a component/CSS base.
- No Supabase schema, records, policies, storage buckets, or production deployment have been changed.

## Repository baseline

At the start of the rebuild, the default branch contained only:
- `README.md` (23 bytes)
- `index.html` (approximately 1.5 MB; 16,179 lines)

The legacy document contains a large collection of accumulated style blocks, inline scripts, room markup, and embedded SQL setup snippets. The source contains hundreds of static element IDs and numerous repeated/overridden CSS sections. This is the reason for establishing a new application architecture rather than continuing the legacy page.

## Confirmed legacy interaction and storage references

The following names were found in the existing source. This is an inventory of references, not a claim that every table or feature is currently healthy.

### Supabase tables referenced

- `archive_entries`
- `archive_book_designs`
- `archive_pages`
- `archive_assets`
- `archive_people`
- `archive_friends`
- `cafe_messages`
- `house_cafe_moderators`
- `house_chat_messages`
- `house_visitor_feedback`
- `house_blog_posts`
- `house_chronicle`
- `house_chronicle_comments`
- `house_timeline_entries`
- `house_site_settings`
- `house_audit_log`
- `house_audit_notification_state`
- `house_audit_actor_settings`

The source also contains references to the following Storage buckets:
- `archive-assets`
- `cafe-attachments`
- `house-chat-images`

RPC references found:
- `get_unlisted_friend_archive_record`
- `get_unlisted_house_archive_record_with_attachments`
- `house_audit_record_local_activity`

The legacy client uses the Supabase JavaScript v2 client, email/password sign-in, sign-out, and auth-state listeners. Existing public and Keeper-only data paths are interwoven in the same document. The exact policies, ownership rules, triggers, and storage access rules must be reviewed before any migration or reuse.

### Visitor spaces: important separation

The legacy source currently places a public community message board inside the hidden Little Lantern Café room. Its visitor notes and replies use `cafe_messages`. The live Chatroom is a separate experience backed by `house_chat_messages` and a Realtime channel. Bug reports/visitor feedback use `house_visitor_feedback`.

The replacement will give these three destinations separate identities and room experiences:
1. Little Lantern Café
2. Message Board
3. Chatroom

Existing Café message-board content must be preserved. Its future placement or migration will be decided only after the complete content and relationship audit; no records are being moved at this stage.

### Existing archive and editorial capabilities

Observed archive systems include:
- General archive entries and per-entry metadata
- Book cover/design records and page/spread records
- Uploaded archive assets
- People/character profiles
- Friends records with visibility states and direct/unlisted retrieval
- Public Chronicle posts and comments
- Blog posts, timeline entries, and Almanac records
- Visitor feedback review and Keeper replies
- Chat moderation
- Audit history and notification/read-state handling
- House settings and appearance controls

These systems need a field-level schema and behavior inventory before adapters are implemented.

## Initial replacement foundation

The branch currently contains:
- Vite + React + TypeScript project configuration
- A new application entry point and component structure
- A new entrance/threshold composition
- A first-pass wing directory and canonical room registry
- Four theme tokens: Candlelight, Daylight, Twilight, and Observatory
- Responsive layout breakpoints and reduced-motion handling
- A build/typecheck workflow for the isolated rebuild branch

The room registry is a planning baseline, not yet the final verified route map. Proposed rooms remain proposals until confirmed.

## Security and data-preservation gates

Before connecting the replacement to the existing Supabase project:
1. Inspect every table definition, index, constraint, trigger, RLS policy, grant, RPC, and Storage policy.
2. Verify which records are public, private, unlisted, draft, or Keeper-only.
3. Verify the Keeper identity and authorization source. Never authorize using user-editable metadata.
4. Review every SECURITY DEFINER function and its execute grants.
5. Confirm all existing content counts and relationships with read-only queries.
6. Implement read adapters first; verify data parity before any write path.
7. Do not rename, delete, rewrite, or migrate production records until a tested backup and explicit migration plan exist.

## Not yet completed

- Full field-level Supabase schema/RLS audit
- Complete source-level room and interaction map
- Data counts and backup verification
- Theme and asset inventory
- Individual room implementations
- Authentication and authorization integration
- Content adapters and migration verification
- Browser/device QA
- Hosting/deployment selection and production release

No production release is authorized by this branch work.