# Q-BITS EDRMS — Glass UI mockup

A clickable redesign of the **Q-BITS Electronic Document and Records Management System** (Ministry of Health – State Department for Medical Services). It uses the glass UI and keeps every journey from the live system at [edrms.qbits.africa](https://edrms.qbits.africa).

It is plain HTML, CSS and JavaScript with no build step. Fonts and the screen-capture library are bundled, so it also works offline. Open `index.html`, or serve the folder with GitHub Pages.

![Dashboard](docs/screens/dashboard.jpg)

## What's in it

### Round 4
- Chat history panel is white (like the reference): search, each chat with a line from it, a preview of the document or file it involved (page or cover), the time, and **Create new chat** at the bottom.
- The bottom-right Q-BITS button is now a round teal button (white mark, flowing rim) instead of the long pill; the Q-BITS mark is white on teal everywhere it sits on teal (header, side menu, Overview box) for better contrast.
- Overview: tiles and notifications fill the page at 100% (down to the Q-BITS box), bigger tile icons, and a **Quick actions** title with **View all** just above the tiles – it opens the system on Correspondence (My Queue for officers) with the side menu open, so every page is in view.
- Every "Start here" item now answers in the chat: **Open a new file** (pick the subject from the file plan → sent for approval, or a full file opens its next volume), **Track a file movement** (search, pick the file, see every electronic and paper movement), **Request a file**, **Physical File Register** (confirm **I have it** / **I don't have it**), plus the ones already in the chat. Opening the system stays as a link at the end.
- Q-BITS page: the header row (Hello, the icons, New chat and History) stays on screen while you scroll.
- Overview: the Q-BITS suggestions card is gone; a Q-BITS box sits at the bottom of the page and opens the answer on the Q-BITS page.
- Phone menu: the Q-BITS AI button is teal.
- Report an issue: the chosen type is teal, and the Q-BITS buttons now show in the screenshot.
- Registries & Files: the registry filter is gone from Filter (pick a registry from its folder); new **Secret Registry** with its own files.
- Small screens: the side menu never takes a column (the cause of squashed pages like Correspondence).

### Round 3
- The Q-BITS page has no side menu again. In a chat, "Hello, John · Registry Officer" sits in the header row with the icons; **New chat** sits under it, in line with History and the same size.
- System header: the long **Q-BITS AI** button comes first, before Search. On phones it is in the "more" menu with the darker side-panel look.
- Upload tabs (Upload page and the Q-BITS upload panel) scroll sideways on small screens, like My Queue's tabs.
- Registries & Files: one **Filter** button (shows how many filters are on) opens Sort, Show, Stage and Registry; **Clear filters** and **Done**. Files show 60 at a time with **Show more**.
- Upload in Q-BITS shows the document on the left (your PDF or photo itself; a letter preview for email attachments) and the details on the right. **Stamp** puts the Registry stamp on the preview; a letter still needs it before it can go for marking.
- No star icons anywhere: the AI icon is now the Q-BITS mark.
- Searching by reference (e.g. "SDMS/ADM") – in Q-BITS and on Registries & Files – shows only the files whose reference starts with it, in reference order (a class code without a slash, like "ADM", ranks those first); with many results the cards are smaller and in two rows, showing the first 40 with the total.
- Every files answer in Q-BITS has its own **Search** box (by name or reference number, e.g. SDMS/ADM) that narrows the cards in place, and **Go to Registries & Files** at the end (carries the search over).
- About 2,000 more files (`js/bulk.js`): 1,650 in the Main Registry built from every subject in the State Department file plan (ADM, HR, ACC, SCM, MI) (by year, county and volume) and 400 HR personnel files.

### Q-BITS page, round 2
- Lands on Q-BITS after sign-in with the side menu shown collapsed (expand it with its button; it collapses again next time you come back).
- Background: the teal mountains drifting slowly, so the glass panels show through.
- **Start here** sits right under the Q-BITS box; recent notifications are gone from this page – the three header icons (tasks, messages, notifications) are at the top instead.
- Phones and tablets: the Q-BITS box is fixed at the bottom of the screen, always ready to type.
- The Overview card is now **Q-BITS suggestions**.
- In the system: a Q-BITS button sits next to Search in the header; on phones the "more" menu ends with the Q-BITS AI button, below Notifications.
- The bottom-right **Chat** panel is only the chat now (no user guide or support sections) and uses the mascot's head instead of stars.
- Reminders close by themselves after 10 seconds (they wait while the pointer is on them).

### Upload inside Q-BITS
Choosing an upload (from the **+**, or from Q-BITS's answer) opens an upload panel right below the search bar – no page change. Single document, bulk or email attachments; Q-BITS reads each one and fills in subject, sender, their reference, dates and confidentiality for you to check; choose a file to put it in or keep it as a new letter (with the Registry stamp), then **Save**. The saved letter appears in the chat with **Send for marking…**. From officers and From SAGAs still open their own registers in the system (not wired into Q-BITS yet), and Q-BITS says so.

### The whole letter journey in the chat
Registry uploads → **Send for marking…** → Principal Secretary **Mark…** → Registry "Marked letters to file" → **File it…** → **Send to the Action Officer…** → Action Officer **Add a minute…** / **Return to the Registry…** → Registry sees it in "Files to send on". Checked end to end signed in as each user.

### Head of HR Records: opening a personnel file
The button is now **Open file**: a new employee's file (or the next volume) opens straight away. Only when the reason is **The personnel file is missing** (with where it was looked for) does it go to the **Director, HR** for approval; it shows in Peter Njoroge's approvals and, once approved, the Head of HR opens it. Also available in Q-BITS ("Open a personnel file").

### System Administrator in Q-BITS
"Create a user" (form in the chat), "Show failed sign-ins" (grouped by address, with **Block this address**), and "Change a routing job" (table of roles; editing opens Roles & routing).

### Work inside the Q-BITS chat
Q-BITS lets you do the work in the chat; opening the system is the last option ("Open … in the system" at the bottom of an answer).
- **Letters to mark** (Principal Secretary): **Read** shows the letter in the chat; **Mark…** picks the Action Officer and instruction, signs and sends it back to the Registry.
- **Approvals:** **Approve**, or **Reject…** with a reason.
- **File requests** (Registry): **Grant** or **Decline**. HR Digit Holder: **Hand to Head of HR** or **Mark missing…**.
- **Files** (to act on, to send on, to mark): pick the file, look inside (scroll or flip) and act on it there – Registry **Send to an officer…**, Principal Secretary **Mark…**, Action Officer **Add a minute…** and **Return to the Registry…**.
Each finished item turns green with what was done; the officers involved are notified as usual.

### Smarter upload answers
Ask Q-BITS to "upload a document" and it explains the options – a single document, several at once (bulk), or attachments from your email, and for the Registry letters from officers or SAGAs – and asks where it is from, with a card for each. Say "upload several letters" or "upload from my email" and it goes straight to that one.

### The mascot
While Q-BITS searches, the mascot stands on the search bar holding a magnifying glass (and beside the "Looking through your records…" message). When nothing happens on the page for 2 minutes he comes and sits on the search bar; move the mouse, scroll or type and he gets up.

### Sign-in and Welcome polish
The blue sign-in panel's content is centred with no big gap in the middle. The avatar on the Welcome page has no grey box; it has a teal ring.

### Searching with Q-BITS
- **One document found:** Q-BITS shows the page beside its details – the file it is in (with reference and volume), folio, from, to, date, type, pages, EDMS number, where the file is and its confidentiality – with **Open in the file** and **Go to file**.
- **Several documents:** cards; tap one to preview it the same way.
- **Files:** the same file cards as on Registries & Files (cover colour, stage, reference, registry, folios and size) in a strip you can drag (or scroll) sideways. Tap a file to look inside: **Scroll** shows every folio one under the other, **Flip** turns one folio at a time like a book, and **Go to file** opens it.

### Q-BITS answers from what is in the system
Ask "Letters to mark", "Files to act on", "Letters pending circulation", "Show my pending approvals", "What is due today?", "Show file requests", "Show missing files", "my correspondence" or "How many things are waiting for me?" and Q-BITS counts them from the mockup's data ("You have 3 letters to mark.") and lists each one as a card, with a link to the screen.

### Write a correspondence with Q-BITS
Say "Start a new correspondence" (or in one go: "Write a memo to all Heads of Departments about … saying …"). Q-BITS asks for what is missing – the type (letter, memo, circular…), who it goes to, the subject and the main points – then shows the draft in the right template. Tell it what to change ("change the subject to …", "add …", "make it a circular"), then **Open and edit** (saved as a draft in My correspondence and opened in the editor) or **Send to the Registry**.

### Q-BITS AI opens the Welcome page
The side-nav **Q-BITS AI** button now opens the same Welcome page you see after signing in (the old #/ai link redirects there). On the Overview, the **Ask Q-BITS** card (where AI Suggestions used to be) has a chat box and three helper prompts: type a question or tap a prompt, and the Welcome page opens with Q-BITS answering it.

### Q-BITS AI chat panel
The panel's first section is now **What do you want to do?** with helper prompts for your role ("I want to upload a document", "I want to search for a file"…). Each answer says how and has a **Take me to…** button. The panel is teal instead of blue.

### Welcome screen with Q-BITS (`js/welcome.js`)
After signing in, a Welcome screen fades in: "Hello, <name>" with the role in a glass pill, the department, and "What can Q-BITS help you with today?". The search bar has the sitting Q-BITS mascot on top. Below it: recent notifications on the left and "Start here" prompts for that role on the right (Upload a document, Search for a file, Track a file movement…). **Go to system** opens the Overview.

Ask anything and it becomes a chat: while Q-BITS searches, glass placeholder cards bounce with a moving border line, then the answer shows result cards you can open and follow-up chips. It understands "where is / who has <file>" (electronic stage and paper location), "how many…", and screen names. The AI is a simulated demo.

The **+** at the left of the Q-BITS box opens the upload choices for your role: Single document, Bulk upload, From email, and for the Registry From officers and From SAGAs. Each opens the Upload page on that tab.

When you scroll up in a chat, the input shrinks into a round arrow; tap it to jump back to the latest message.

The **History** panel on the right lists your chats with Q-BITS. Hide it with **Hide**, show it with **History**. On phones it opens as an overlay.

### Role pill on the Overview
The role now sits in a rounded glass pill beside the user's name; the second line shows only the department and Ministry of Health.

### Test screen sizes (`preview.html`)
Account menu › **Test screen sizes** opens the mockup inside device frames: Desktop, Laptop, Tablet, Fold open, Fold cover, Flip and Phone, with Rotate. Used for checking responsiveness; not part of the training portal.

### Mobile sign-in
On phones the blue sign-in panel is centred and the system name is smaller.


### Marking Officer tiles
Files awaiting marking · My tasks · Start a new correspondence · Files I have marked · Request Files · Bring Up Diary.

### Action Officer tiles
Files to act on · My tasks · New correspondence (a pencil tile, `assets/tiles/correspondence.svg`) · Files I have acted on · Request Files · Bring Up Diary.

### User Manual on the side
Q-BITS AI → User Manual opens the manual in a panel on the right instead of leaving the page. On desktop the page moves over so both stay visible; on phones it covers the screen. It opens at your role's section, with a search box, section chips, Tutorial mode and Open full manual. Close it with × or Escape.

### Documents sent to you stand out
When a Marking or Action Officer opens a file that is with them, the documents sent to them are highlighted in the Folios table (warm yellow rows with a gold edge and a **Sent to you** tag), with a line above the table saying how many. The same tag and colour mark those folios in the scroll-through pages view. For files the Registry sends from now on, these are exactly the letters it ticked in *Send to Marking*; for older files they are the folios added since the file last left the officer, or else the newest incoming letter. The Registry sees no highlight.

### Contrast
Every page, pop-up and side panel was checked with axe-core's colour-contrast rule in light and dark mode for all three roles, and now passes WCAG AA (4.5:1 for normal text). Fixes included darker avatar colours, white text on the green Open buttons in tables, a darker "Email" label on notifications, a dark-on-gold "Sent to you" tag, readable chat times and bubbles in dark mode, and the Active / Semi-active tags and Reject button in dark mode.

### Responsive layout
- **Phones:** every table turns into stacked cards (column name on the left, value on the right) instead of scrolling sideways; filter bars show the search box and a **Filters** button that opens the date and dropdown filters (with a count of active ones); the My Queue tabs scroll sideways; pages leave room at the bottom so the Q-BITS AI button never hides the last item.
- **Page headers on phones:** the breadcrumb hides (the Back link takes its place), the icons sit on the right of the menu button, header buttons share a row (full width on very small phones), and on the Overview the title, department and Ministry sit side by side under "Hello, …".
- **All widths:** no page scrolls sideways (checked at 320, 375, 414, 768, 1024, 1280 and 1440px for all three roles); tile icon glows stay inside their tiles; date filters never spill out of their panel; the greeting line under "Hello" never ends a line on a dot.

### My Queue (matches the live system)
No Files button in the header. Five tabs across the top: **My Queue** (Files to Act On, Notes for Me) · **File Movement** · **Pending Approvals** (the approvals waiting for you — the same list the header button opens — plus file requests for the Registry) · **Landing Queue** (Registry) · **My Submissions**.

### Registries & Files
Registry only — Marking and Action Officers no longer see it in their navigation or search, and their file pages lead back to My Queue. The Files toolbar gains a **Stage** filter: All stages · Active · Semi-active.

### Upload Document (matches the live system)
Four choices in one connected strip at the top (two by two on phones): **Single Document · Bulk Upload · Import from Email · From Officers** (the last for the Registry). Step 2 stays locked ("Select a file first") until a file is chosen. Import from Email first asks you to connect **Gmail** or **Outlook** — only what you search for is read, nothing is sent or changed — then lets you search and tick emails whose attachments become documents; the button shows how many (Next: Details (n)). **From Officers** shows the Correspondence from officers lists (Waiting to be recorded, Recorded – to send on) with Read, Return, Record and file and Send on. The step-1 label follows the tab (File & Document · Files · Find Emails), and there is an ⓘ next to Select a File.

### Folio numbers and order
- **Folio No fills itself in** when you upload: it shows the next folio in the chosen file (marked *Automatic*) and can't be typed over; in a bulk upload each document takes the next number in turn.
- **Newest to oldest:** in an open file the scroll-through pages (and the Folios table) list documents by when they came in, newest first — so a reply filed as 1a after folio 4 sits above folio 4. The cover stays on top.

### Upload › Details (matches the live system)
The document on the left in a viewer with a dark toolbar (annotate, download, print, full screen), **Sign or stamp** above it, and the AI summary below. The form follows the live order — Received From (pick a saved sender or type a new one, which is added to Mail Senders), Reference Number and Reference Date, Subject, **Where Filed** with Change, **Cross-references** (search by subject, sender, reference, file or folio), **Add a physical enclosure**, Confidentiality — then a Registry details box with Date Received, S/NO and the automatic Folio No. Every field uses the same white pill with one thin border; AI-filled fields only add a pale teal tint and an "AI · %" tag. Each label has an ⓘ hint. The finished step in the stepper shows a green tick. On phones the Back / Cancel / Save buttons line up full width.
Upload › From Officers stays inside the page width at every size, with one padding scale (24px outside, 20px inside).

### Files (matches the live system)
- **File ⋮ menu** on every file card: Stage (Move to semi-active / active), View Details, Submit to Marking Officer (files in the Registry), Send outside, Add to bring-up diary, New Sub-File, Rename / Edit, Move File (to another registry), Clone (same cover, no documents), Share, Notifications on/off, Pin File (pinned files show a pin and sort first), Star File, Delete (with a warning). Officers see View Details, Share, Notifications, Pin and Star. Arrow keys move through it; Escape closes it.
- **Inside a file:** Cover and Upload to this file buttons by Folios. The Folios table has a tick-box per row (and select all), a star per row and a Starred-only filter, and pages of 10 / 25 / 50 with "Showing 1–n of m". Ticking rows shows a bar with View and Version History (one row), Move and Copy to File (they take the next folio numbers in the other file), Share, Download, Star, and Remove from File (Registry).
- The Overview header has no navigation bar; the side menu handles navigation.

### File action buttons
On an open file the Registry sees **Send to Marking Officer** (greyed out with a reason while the file is with an officer) · **Send outside** · **Bring up** · **More actions**, plus the step its stage needs (Send to Action Officer, File away, Retrieve from shelf). **More actions** opens a menu with coloured icons: Add document, File grid · New Sub-File, Rename / Edit, Move File, Clone · Share, Notifications, Pin File. Officers keep their own buttons (Mark file, Responses, Request files, Delegate, Done) with More actions holding Add document, File grid, Share, Notifications and Pin File.

### Settings (Q-BITS ERM layout, tabs from the live Admin Console)
The same page header as every other page (breadcrumb with the open tab, Back to Overview, title, header icons) with a **Dark mode** switch on the right; a row of tab pills; then one panel. Each tab has its own link, e.g. `#/settings?tab=retention`.
- **Admin Console tabs (Registry), as on edrms.qbits.africa/ed-mgt/admin:** **All Documents** (every document with search, filters and pages, plus Open, Lock / Unlock and change Retention) · **Document Types** (metadata fields, OCR on/off, workflow process code, retention rule; New / Edit) · **Retention Rules** (years, what starts the clock, what happens at the end; New / Edit) · **Physical Locations** (Registries › Cabinets › Shelves; add cabinets and shelves) · **Correspondence Templates** (letter, memo, circular, notice, minutes — switch the logo, letterhead, signature and stamp sections and see the page change; Upload a template) · **File Covers** (top line, ministry and default colour, with a live cover preview; used on every file cover).
- **User Management** (everyone's card with *Manage in Q-BITS*) · **Preferences** — **Theme** (Light, Dark, Match my device) and **Font size** (Small, Default, Large, Extra large; scales the whole interface), remembered in this browser · **Registries** · **External Accounts** · **Mail Senders** and **Files & Records** (Registry) · **My Profile** · **Reported Issues** · **Demo data**.
- Pages and tools was removed. Marking and Action Officers don't see the Admin Console tabs.

### Signing in
The sign-in page has no account picker. Sign in with a work email and the demo password `Edrms@2026`:
- Registry Officer — `john.kimani@health.go.ke`
- Marking Officer — `vera.wambui@health.go.ke`
- Action Officer — `virah.creates@health.go.ke`

Any other email, a missing field or a wrong password shows a message under the form. (These are mockup-only details, kept in `js/data.js`.)

### Notifications
Each notification card shows the file and View on top, the message and sender, then when it arrived at the bottom-left and the channel (Email) at the bottom-right.

### Active / Semi-active tag on files
Every file carries a records-lifecycle tag: **Active** while it is in use, **Semi-active** once it is filed away, closed, or untouched for 30 days. It shows on the top-right of each file cover, under the file name in the list view (with an Activity filter), and in the file's header — where the Registry Officer can click it to switch between Active and Semi-active.
On phones the Overview header puts the logo and the icons on one row, with the greeting underneath.

### Carried over from the live system (`js/live.js`)
Checked on edrms.qbits.africa as the Registry Officer and the Action Officer (viewing only), then rebuilt in the glass style:
- **Header buttons on every page:** Pending approvals (with a count) and Messages (unread count), between Search and Notifications.
- **My Pending Approvals** (`#/approvals`): file opening, closing and disposal requests, document upload approvals and documents sent for review — Details · Type · Status · Progress · Due date · Started · Started by, with Overdue flags. Review opens the request; Approve, or Reject with a reason. A Decided tab keeps the history.
- **Messages** (`#/messages`): a chat inbox — search conversations, start a direct message or a named group, add people to a group, see who is in it, and send messages. On phones the list and the chat take turns.
- **Correspondence from officers** (Registry, `#/correspondence`): letters, memos, circulars and notices officers have written. Read, Return with a note, or Record and file (it gets an Inward Register number and the next folio in the chosen file); then Send on — by courier, email, hand delivery or registered post when it goes outside, or to an officer inside.
- **My correspondence** (Marking and Action Officers, `#/mycorrespondence`): Start new correspondence asks "What are you writing?" — Official Letter, Forwarding Letter, Internal Memo, Savingram, Circular, Notice or Minutes of a Meeting — and a subject, then a writing form with a live letterhead preview. Save a draft or Send to Registry; returned items show the Registry's note and can be fixed and resent.
- **Request Files** (officers, `#/requestfiles`): search other files by subject, reference, name or folio — you see only what each one is — and request access with a reason and a duration. My requests shows what you asked for and the answer.
- **Reports Dashboard** (`#/reports`): four headline numbers (Total files with active / semi-active split, Total documents with the last 30 days, Pending tasks, SLA breaches), **Files by stage** (one-colour bar chart, each bar opens that stage), **Documents received** per week for the last 8 weeks, **Needs attention** (SLA breaches, access expiring, missing documents, legal hold, awaiting disposal — each with a status colour, icon and word: Act now / Check / Watch / Clear) and **OCR and AI reading** (share read and filed, waiting for review, OCR jobs). Refresh updates the time.
- **Overview:** "Open Q-BITS AI" on the AI Suggestions card, and each notification shows its channel (Email). The officers' tiles are set out under Marking Officer tiles and Action Officer tiles below.
- **Side navigation:** the Registry section gains Correspondence and Reports Dashboard; officers get My correspondence, Request files and Reports Dashboard.

### Overview (first page, every role)
- A **compact glass header**: the Republic of Kenya / Ministry of Health logo with "Hello, <name>" and their title · department · Ministry of Health beside it, search, notifications and account on the right, and the **navigation underneath** — Overview · Registries & Files · My Queue · Bring Up Diary · Settings for the Registry, and Overview · Registries & Files · My Queue · Request file · Settings for the Marking and Action Officers (it scrolls sideways on phones). There is no light/dark switch in the header; it lives in Settings › Appearance.
- On desktop (1200px and wider) **Recent Notifications** sit on top of the **AI Suggestions** card in a column to the left of the action tiles, and that column stays in view as you scroll. The file movements or files table sits under the tiles, the same width as them. On smaller screens AI Suggestions and notifications come under the tiles (side by side, then stacked on phones). Suggestions are worked out from the files: files waiting to be routed, bring-ups due today, documents to validate, access requests, drafts. Each has a button that takes you there, and the dots switch between them.
- **Six large tiles** on the right, with counts. Upload, Registries and Files, File Movements, Outward Register, Inward Register and Bring Up Diary use the supplied tile artwork (`assets/tiles/`); the other tiles' icons are drawn to match. The Registry gets Upload Document, Registries and Files, File Movements, Outward Register, Inward Register and Bring Up Diary. Marking and Action Officers get their own six.
- The Action Officer only sees their own registry.
- The **top navigation is only on the Overview**. Every other screen has the **side navigation** with the **Q-BITS AI** button first (it opens the Q-BITS AI page), then the same items as the Overview's top navigation except Settings (Overview · Registries & Files · My Queue · Bring Up Diary or Request file; Settings is the gear by your name), plus search, recent notifications, and Settings and Sign out next to your name. Its collapse button shrinks it to icons on desktop and closes it on phones.
- **Files to act on / Files I have marked or acted on** tiles use the supplied clock and double-tick icons (`assets/tiles/to-act.svg`, `acted.svg`); the **Request file** tile uses `assets/tiles/request.svg`.
- **Q-BITS AI page** (`#/ai`, from the side-nav Q-BITS AI button, as in the Q-Bits ERM): a full-height chat in shades of blue with the Q-BITS mark, starter questions, "What needs my attention today?" answered from your files, Try asking, What I can do, and New chat. It shares the conversation with the Chat pop-up from the bottom-right Q-BITS AI button.
- **My Queue** is one page with two tabs: **My Queue** (Files to Act On, Notes for Me, Pending Approvals, Landing Queue, My Submissions) and **File Movement** (what used to be File Routing: search plus stage tabs with counts — the Stage dropdown is gone). Switching tabs doesn't add a step to Back.
- **Request file** (Marking and Action Officers) asks the Registry for any file, with a reason; the Registry sees it under My Queue › Pending Approvals.
- **Back to <screen>** sits above the title on every screen (the Q-BITS BackLink): it names and returns to the screen you came from, or the parent page when you arrived directly.
- **Account menu:** the avatar at the top right opens your name, title and department, with **My Profile**, **Change Password** (checked: current password, 8+ characters with letters and a number, matching confirmation) and **Logout**. Escape or a click outside closes it.
- **Registries & Files:** picking a registry shows only that registry, with **View all registries** to bring the rest back.
- **Contrast, light and dark:** every screen for all three officers, plus the AI page, a picked registry and the account menu, is checked by pixel (text against what is actually behind it); all text meets 4.5:1, large text 3:1.
- **The Registry's side navigation has a Registry section**: Correspondence, Inward Register, Outward Register, Access Requests and Physical Files. Physical Files is about file location (where each paper file is) and has two tabs: **File location** and **File Census**. These pages are no longer listed in Settings.
- **Settings › Pages and tools** opens everything else: My Queue, Upload Document, Bring Up Diary, Notifications, User Guide, Movement Sheets, and for the Registry Files & Records and Mail Senders.
- **Every table has search and filters** in one bar above it: a search box, From / To dates on the table's date column (e.g. Sent from / Sent to on the Outward Register), and an All-or-one dropdown for each useful column (From, File, Status, Officer, Type, Confidentiality…), built from the values in the table. A line under the bar shows "N of M entries" and **Clear filters**. Filtering happens in place, so typing never loses focus, and each table remembers its filters while you move around. This covers the Overview tables, Registries & Files (list view), the Folios table, letter Versions, My Queue and File Movement, Inward and Outward Registers, Movement Sheets, Bring Up Diary, Access Requests, Mail Senders, File grid, Physical Files, File Census and Files & Records.
- **An open file starts with a searchable Folios table** only — no long scroll of pages: Title · Reference · Folio · Type · Created by · Status · Confidentiality · v · Modified. Search by title, reference, folio number, type or officer. Next to the Folios heading, two icons switch between the **table** and **scroll through the pages** (the cover and every folio, with the side panel). Clicking a row (or Enter) opens that letter's own **details page**; links straight to a document open the pages.
- **Minutes are numbered per letter**: every letter's first minute is I, then II, III… (saved data is renumbered in date order when the mockup loads).
- **Letter details page** (`#/file/<file>/letter/<folio id>`): the reference, status, confidentiality and type under the title, a star, and four tabs — **Overview** (created by, type, created, folio, expiry, file, tags, and the letter itself with Print and Read in the file), **Metadata** (from who, reference number and date, subject, date received, confidentiality; the Registry can edit and save), **Versions** (upload a new version) and **Cross-References** (refers to, referred to by, physical enclosures, books and legal documents). **Comments** sit on the side: the minutes, sticky notes you can see, and comments anyone can post. In the scroll-through pages each folio bar has **View letter details**. Leaving the file and coming back starts on the table again.
- **Marking and Action Officers can add files too**: New File and Upload are on Registries & Files, Upload Document is one of their tiles, and an open file has Add document.
- The main colour is **#007F7B**, over a misty teal mountains background (`assets/bg-mountains.jpg`, 5262 × 2949, darkened in dark mode).

### All Files
- **Registries** (formerly Folders) are shown at the top. Click one to see only its files.
- **Sort** (most recent, oldest, size, name) and **Show** (files and registries, files only, registries only, starred, TY, **draft files**) dropdowns, plus a registry picker.
- **Draft files**: New File has **Save as draft**, and Cancel offers to keep what you typed as a draft. Drafts stay out of every list until you choose **Show → Draft files**. Opening one shows **Open file** (starts using it) and **Delete draft**.
- **Grid / list** toggle. The list view is a table with Title · Reference · Folio · Type · Created by · Status · Confidentiality · Modified. Click any heading to sort by it.
- Each card shows the file's **real cover**, the one set when the file was created.

| Grid | List |
|---|---|
| ![](docs/screens/all-files.jpg) | ![](docs/screens/all-files-list.jpg) |

### File covers, as in the live New File form
- New File puts the form on the left and a **live cover preview** on the right. The preview shows File No., Republic of Kenya, Ministry of Health, Department, Subject and the movement sheet.
- The cover has ten colours, a department line and optional header wording.
- The same cover appears on the cards, in list thumbnails and at the top of the file. Its movement sheet fills in as the file moves.
- Opening a file's **Cover** tab and changing the subject, department, colour or wording **updates the real cover straight away**.

**New File follows the live form's rules:**
- **Reference series:** "…or the next number in a series" shows only while Reference No. is empty. It disappears as soon as you type a reference, and is never offered for Personal or temporary files.
- **Who can see it:**
  - **Organization** is visible to everyone.
  - **Department** is visible to one department and needs a **Department** choice.
  - **Personal** is visible only to you, and the file gets a personal reference.
- **Sub-files:** a file with a parent shows "Scope inherited from parent" instead of the scope choice.
- **Temporary files (TY):** these are opened from an approved request under Files & Records › Requests. The reference is fixed by the request and the file is Confidential. Personal isn't offered.
- **Visibility in Registries & Files:** Personal and Department files only appear there for the people allowed to see them.
- **Error messages:** the wording is the live system's own: "Name / Subject is required.", "Please select a department.", "Give the reference number, or the reference series to take the next number from."

### Opening a file
- The file opens on the **cover**. Scroll down through every folio, from the latest down to folio 1, as in the live system.
- The side panel has **Folios** (it follows your scroll and you can click to jump), **Notes**, **Movement**, **Cover** (Registry only) and **Details**.

### Comments (minutes) and sticky notes
![Comments and sticky notes](docs/screens/annotations.jpg)

- **Add comment** writes directly on the page, numbered automatically (I, II, III…) with your signature and the date.
  - Choose an **ink**: blue-black, black, red or green.
  - Choose a **hand**: Neat, Print or Cursive.
  - **Drag** it anywhere on the page and **resize** it from the corner.
  - You can only move and edit your own comments, and only while the file is with you.
- **Sticky note**:
  - Pick one of six colours.
  - Address it to **everyone** or to **one person**; then only they and you see it.
  - **Drag** to place it, **fold** it to read what's behind it, or **remove** it.
  - Notes addressed to you are listed in **My Queue → Notes for Me**.

### Responses with templates
![Templates](docs/screens/templates.jpg)

The Action Officer's **Responses** form has a **template picker**: Official letter, Internal memo, Circular or Acknowledgement. Each one previews live. **View template** shows the finished page, with two buttons:
- **Download** saves it as a Word document.
- **Send** adds it to the file as the next sub-folio (1a, 1b…), signed and stamped if chosen.

You can also upload a document instead of writing one.

### Q-BITS AI
| Hub | AI chat |
|---|---|
| ![](docs/screens/ai-support.jpg) | ![](docs/screens/ai-chat.jpg) |

Both buttons come from the Q-BITS design skill, with its CSS copied exactly into `css/qbits-shell.css`:
- **Side-nav Q-BITS AI button:** the first item in the side navigation. It's teal frosted glass with the vector qb mark (both shapes white) and a rim that flows every 4s. It opens the AI chat and stays active while the chat is open. When the side navigation is collapsed it becomes a 48px disc.
- **Bottom-right Q-BITS AI hub:** a teal pill. Clicking it slides the white logo disc to the right end, swaps the label from **Q-BITS AI** to **Ask Q-BITS**, and turns the pill to translucent teal glass. **User Manual**, **Capture Screen** and **Chat** then rise one after another. Escape or a second click closes it.

The hub's three actions:
- **AI chat** answers from the user guide, with the FAQs as sample questions. In this mockup the answers are matched from a fixed list; they don't come from a live AI.
- **Capture screen** takes a screenshot of the page you are on and opens **Report an issue**:
  - **Attach screenshot** (on or off), **Retake** and **Download**.
  - A **Type** choice of Error, Question or Suggestion.
  - **Describe the issue**, with the **Page** you were on filled in.
  - **Cancel** or **Send report**. You can also drag on the screenshot to highlight the problem.
  - Reports are listed under **Settings**.

  ![Report an issue](docs/screens/capture.jpg)
- **User guide** is a searchable manual covering every role, comments and sticky notes, All Files, reporting problems and a glossary.

### Upload Document (Registry)
Same three tabs as the live system: Single Document, Bulk Upload and Upload From Email.
1. **File & Document**: pick the file (or make a new one) and add the document. **Save & Proceed** always responds and says what's missing.
2. **OCR and AI** start as soon as the import finishes: Importing → Reading the text (OCR) → Finding the sender, reference, dates and subject (AI) → Checking for duplicates and related folios.
3. **Details** uses the live system's fields: S/NO (blank = auto), Date Received\*, Received From\*, Sender's Ref No, Sender's Ref Date, Subject\*, Folio No, Confidentiality Level (with Restricted to for Confidential and Secret), Cross-references and Physical enclosures. Fields the AI filled carry an **AI · %** chip until you edit them. Next to the form are a preview and an AI summary. Bulk uploads page through each document. The error messages are the live system's own wording.
4. **Save** files the document and opens a pop-up: **Back to dashboard**, **Proceed to file** (opens it at the new folio), or **Sign or stamp it first**.

| OCR and AI | Details | Filed |
|---|---|---|
| ![](docs/screens/upload-ai.jpg) | ![](docs/screens/upload-details.jpg) | ![](docs/screens/upload-filed.jpg) |

The OCR and AI are simulated in this mockup. They read the file name, the email it came from and the files already in the system.

### Light and dark mode
The toggle is the Q-BITS design skill's sky switch (CSS in `css/qbits-shell.css`). In light mode it shows a blue sky with the sun and clouds. Clicking it slides the knob right and turns it into a cratered moon, the clouds sink, five stars twinkle, and the page's colours ease over. It is in **Settings › Appearance** (it was taken out of the page headers). The choice is remembered in this browser. Letters and file covers stay paper-coloured in dark mode.

### Overview for each role (live dashboards)
- **Registry Officer:** nine tiles with the supplied artwork (`assets/tiles/`): Upload Document, Registries and Files, My Tasks, File Movements, Outward Register, Inward Register, Files Requested (access requests), Physical Files and Bring Up Diary. Then comes **File movements**, with **Show movements**. Create File is on Registries & Files, search is in the side navigation, and Files & Records and File Census are under Settings › Pages and tools.
- **Marking Officer:** the cards are Files sent to me, My tasks, All files, Files awaiting my marking and Files I have marked, followed by a **Files to mark** table (File, Stage, Documents, Sent by, Since, Open).
- **Action Officer:** the same cards, with Files to act on and Files I have acted on, followed by a **Files to act on** table.

![Marking Officer](docs/screens/dashboard-marking.jpg)

- **Physical Files (File Movement Register):** **Hand over** a whole file or a single document to an officer or a room, with a purpose. It then goes through four states: Waiting for receipt, With holders, Returned, to acknowledge, and Closed. The buttons are Acknowledge receipt, Return to records, and Acknowledge return (which asks for the rack or shelf).
- **Files & Records:** request to open a new temporary file, close a file or dispose of a closed file, with a reason. Each request is sent for approval. The tabs are Requests, Files (All / Open / Closed / Disposed, with location and last folio), Registers and Statistics. There are also links to File census and the Bring-up diary.
- **File Census:** start a census of all files or personnel files only. Mark each file Found (and where) or Missing (with remarks), download it, then close the census.

| Physical Files | Files & Records | File Census |
|---|---|---|
| ![](docs/screens/physical-files.jpg) | ![](docs/screens/files-records.jpg) | ![](docs/screens/file-census.jpg) |

The reason lists for Files & Records come from the live system's database, which wasn't loading on the live site, so the mockup uses sample reasons.

### Registry tools behind the quick actions
Inward Register, Outward Register (with Dispatch), Movement Sheets, Bring-up Diary and Access Requests (approve or decline, with an expiry date).

### Sign-in page
The left panel is #0052BD with the Kenya coat of arms, Ministry of Health with **State Department for Medical Services** as a small tab beneath it, the system name and the Q-BITS lockup ("Powered by CodexAI Kenya"). The form side uses dark text on lighter fields so every label reads clearly against the teal background.

![Sign in](docs/screens/login.jpg)

### User Manual and Tutorial mode
The User Manual opens from the Q-BITS AI hub. At the top is the design system's **Guide | Tutorial mode** switch, so each journey is listed once instead of appearing both as banner chips and in the guide's contents.

**Tutorial mode** lists seven journeys (32 steps), each with a screenshot of this system (`assets/tutorial/`):
1. **Getting around** (everyone): the Overview, what needs you today, side navigation, search, light or dark, and Q-BITS AI.
2. **Receive and file a letter** (Registry): choose the file, add the document, OCR and AI, check the details, the Inward Mail Register, Mail Senders.
3. **Submit a file for marking** (Registry): open the file, choose which letters the Marking Officer sees, track it in My Queue › File Movement.
4. **Mark a file** (Marking Officer): Files to mark, record what should be done and by whom, the file grid.
5. **Act on a file** (Action Officer): read the marking, write a response, comment, request another file, Done.
6. **Close the loop** (Registry): file it away, send it outside, the Outward Mail Register.
7. **Paper files and records** (Registry): hand over a paper file, Bring Up Diary, Files Requested, open/close/dispose requests, file census.

Each journey has two ways in:
- **Start** runs the design system's live tour (`QBits.tour`) on the real screens. It signs you in as the right officer, highlights each control in turn with a ring and a tooltip, and moves between pages for you. **Show screenshot** zooms the step's picture.
- **Screenshots** opens a page with every step as a card: the picture (click to zoom), what to do, and **Try this step in the system**.

| Tutorial page | Live tour |
|---|---|
| ![](docs/screens/tutorial.jpg) | ![](docs/screens/tour.jpg) |

### Journeys added from the live source
- **My Queue › File Movement:** a search box (file name, reference, letter, sender) and the stages as tabs with counts (they scroll sideways on phones).
- **Submit to Marking Officer:** tick the letters and documents the Marking Officer should see. Unticked ones are kept back and hidden from them.
- **Send outside:** records a letter sent out of the Ministry (send to, date, our reference, how it went, remarks) in the **Outward Mail Register**.
- **Mail Senders:** the names offered under Received From and Send to. Add, edit, search, and switch names off without losing history. It's under Settings and linked from both mail registers.
- **File grid:** a file's movement sheet as a table, with a CSV download (File grid button on a file).

### Header logo
The circle in the side navigation and on the Overview carries the Republic of Kenya / Ministry of Health lockup. It's built from the high-resolution coat of arms (`assets/coat-of-arms.png`) and live text, so it stays sharp at any size; the supplied 180px image would blur when scaled.

### Demo files, documents and notifications in every state
Sign in as each role to see every state the system can show:
- **Action Officer (Virah):** EDRMS Documents was *sent back* (red strip says why), IT Documents is for action, Q2 Invoices is *delegated* to Mercy Achieng, Measles-Rubella Campaign was *returned from action* with a signed reply. Notifications cover For action, Sent back, request Approved / Declined, Returned correspondence and Bring up.
- **Marking Officer (Vera):** Senate of Kenya is waiting for marking; Q4 Documents was *sent back for re-marking*. Notifications cover For marking, Sent back, Done (the officer finished) and Approval needed.
- **Registry (John):** ACME Company Ltd was *returned from marking* (marked to Virah, ready to send on); CodexAI and Measles-Rubella were *returned from action*. Notifications cover Returned, Marked, Requested (file and access), Delegated and new Correspondence.
- **Document states:** Landing, Draft, Pending approval, Approved, Rejected, Returned for rework, Signed, Sent, Locked, Archived and Filed — each with its own chip.
- Every notification shows its kind and opens the right place (the file, Request files, Approvals, Correspondence). Each one about a file also has **Open file** and **Open document** buttons (the document named in the notification, else the newest in the file). The *Marking instruction* strip has a **See minute** link that opens the letter and highlights the minute the instruction came from.
- More actions has **Add document**; File grid and the Cover button next to Upload were removed.

### Files & Records (Registry)
The live *Files & Records* page, renamed **Files & Records** and added to the Registry side menu (the count shows requests awaiting approval). - **Requests** – open a new temporary file, close a file or dispose of a closed file. Each one goes for approval; the list below can be searched and filtered by request type, status and date.
- **Files** – every file with its state (Open, Closed, Disposed) and stage (Active, Semi-active), location, documents and last folio. Filter by state and stage; move a file to semi-active or back, or start a closing or disposal request from the row.
- **Registers** – the file opening, closing and disposal registers and the inward and outward mail registers for a chosen year, with Download Excel.
- The statistics moved to the **Reports Dashboard** under *Mail and file lifecycle*: mail counts as tiles, files as two bar charts (opened, closed and disposed in the year; open, closed, awaiting approval and overdue bring-ups right now), and mail by month.

### Registry journey (version 2)
1. **Upload** a letter or document – no file is chosen (Upload Document › Single, Bulk or Email).
2. **Details** – sender, reference, subject, confidentiality and register details. *Save and send to a Marking Officer* opens a chooser (Vera Wambui, John Dalizu…); *Save only* keeps it to send later.
3. The **Marking Officer** only ever gets letters, never whole files. She finds them under *Letters to mark* in My Queue (and in her notifications), says who should act and what to do, and sends it back to the Registry.
   On the letter's own page the Marking Officer (and the Registry) keep the live tools: **Add comment** writes a signed minute on the page, **Sticky note** leaves a note for someone, and **Sign / stamp**; the Marking Officer also sees a *Comments and notes* panel listing them (the Registry does not, when it views letters from Correspondence). Everything written moves with the letter when it is filed.
4. The **Registry files the letter**: it picks a file in the Registry and the letter becomes the next folio, with the marking as its first minute.
5. The Registry **sends the whole file to an Action Officer**, choosing who (the officer it was marked to is suggested), with an optional minute.
Uploading from a file page (*Upload to this file*) still files straight into that file. Letters not yet filed appear in the Inward Mail Register as *Not filed yet*. Each letter has its own page (`#/letter?id=…`) with the document, the next step and its movement.

### File Movement
My Queue › File Movement has two tabs: **Electronic File Movement Register** and **Physical File Movement Register** (paper custody: Open, Waiting for receipt, With holders, Returned to acknowledge, Closed, with *Hand over* for the Registry; officers see their own handovers). The electronic register is one row each time a whole file leaves the Registry for an Action Officer, with the columns **Date, Reference, Subject, Action Officer, RM, Receiving Officer, Date, Returned**. RM is the Registry officer who released the file. Action Officers see the rows for files sent to them. Files are sent with *Send to Action Officer* on the file (the Marking Officer no longer receives files).

### Incoming for me
Every role has *Incoming for me* in the side navigation (after My Queue): correspondence from outside the organisation that was sent to the signed-in officer, with its status (New, Received, Being registered, Registered, Returned). *Open* shows the sender, message and attachments; for officers the Registry registers it and routes it to them, and once registered it links to the letter in the EDRMS. The count shows items not yet opened.

### Upload › From SAGAS
A fifth Upload tab for the Registry (*From SAGAS*): switch *Accept submissions from SAGAS* on or off, copy the submission link, and set the name senders see (*Shown as*). Submissions are listed with **All, New, Received, To register, Registered, Returned** and a search. *Receive* takes one into the EDRMS – it must be stamped first (Stamp in its pop-up), or it shows "You cannot proceed without a stamp". *Stamp and sign* opens the document page by page: drag the red Received stamp and your signature to where they go, resize them by the corner handle or the Size slider (arrow keys and + / − work too), switch either off, then *Confirm stamped copy*. The pop-up then shows a thumbnail of the stamped page, *View stamped copy* and *Edit stamp*, and Receive goes through. The page images are in `sample-documents/pages/`, *Register* records it as a new letter in the Inward Register and asks which Marking Officer to send it to, and *Return* sends it back with a reason.

### Correspondence (Registry)
Title *Correspondence*, sub-title *View movement of letters and files from marking and action officers*. The tabs and *Upload a letter or document* sit on one line. Three tabs – **Received** (recorded letters and documents waiting to go to a Marking Officer), **Marking Officer** (letters or documents, each tagged Letter or Document) and **Action Officer** (whole files) – each with **All**, **Sent** and **Received** and a line saying what that selection holds. Received from the Marking Officer leads to *File this letter*; received from an Action Officer leads to *File away*. The officers' own drafts (memos, circulars) are still recorded from Upload › From Officers.

### Notifications
Clicking a notification opens a **Notification pop-up** (as in the live system): who it is from, a short heading, the file, document or letter it is about, when it was delivered, and its buttons – *Mark as unread*, *Open file* / *Open document* / *Open letter*, and the action it asks for. The side panel lists them, and each notification has the action it asks for – *File this letter*, *Mark this letter*, *Send to Action Officer*, *File away*, *Mark file*, *Act on it*, *Review* – beside *Open file* / *Open document*, plus a tick to mark it read or unread without closing the pop-up.

### Sizing
On desktop (1200px and wider) the whole interface is drawn at 80% (`html { zoom }`), so a browser at 100% shows the compact layout, with five file cards across on Registries & Files. The Font size preference multiplies on top. Full-height pieces divide `100vh` by the zoom, and menus convert screen pixels with `uiZ()`. The values are recorded in the *EDRMS Glass* design system.

### Registers
The Inward and Outward Mail Registers have **Download Excel** (a .csv that opens in Excel).

### Navigation
Upload Document is in the side navigation for every role, straight after Overview.

### Version 2 header
Version 1 is kept on the `glass-ui-v1` branch. Version 2 follows the live system:
- **One top bar on every page** – Back, the breadcrumb (Overview › … › this page) and the icons (search, approvals, messages, notifications, account). On phones the menu button, Back and the current page stay; the breadcrumb shortens.
- **Title, details and buttons on the page** – under the bar, in dark text: the page title, a short line about it, any status chips, and the page's buttons on the right. Secondary buttons are white pills with a teal outline; the main action stays solid teal.
- The Overview keeps the version 1 header (logo, greeting and icons in the teal card). Recent Notifications come first and AI Suggestions sit below them, on every screen. More actions no longer lists Add document (use Upload to this file).
- On phones, Search, My tasks, Messages and Notifications fold into a three-dots menu at the top right, next to your account.

## Journeys (unchanged from the live system)

```
Registry ──send──▶ Marking Officer ──mark──▶ Registry ──send──▶ Action Officer ──done──▶ Registry ──▶ Filed away
```

| Role | Account | Can do |
|---|---|---|
| Registry Officer | John Kimani | Upload → Landing Queue → validate. Create files and covers. Send to the Marking Officer, then to the Action Officer the file was marked to. File away. Registers, bring-ups, access requests. |
| Marking Officer | Vera Wambui, Principal Secretary | Comments and sticky notes on folios. **Mark file** to an Action Officer, which returns it to the Registry. |
| Action Officer | Virah Creates, Head, National Vaccination Services | Responses from templates, Request files, Delegate, comments and sticky notes, **Done – return to Registry**. |

In the live system each role is a separate login. In the mockup you pick one on the sign-in screen and switch with the avatar at the top right.

## Project layout

```
index.html               entry point
css/app.css              design tokens and all components
js/data.js               people, registries, cover colours, inks, hands, templates, FAQs, user guide, seed files
js/app.js                router, screens, journeys, annotations, Q-BITS AI
js/vendor/html2canvas    screen capture (MIT)
assets/bg-mountains.jpg  background image
assets/tutorial/         step screenshots used by Tutorial mode (WebP)
css/qbits-tour.css       Q-BITS design system tokens and Tour, segmented switch
js/qbits.js              Q-BITS design system behaviour (window.QBits: tour, hub, theme)
css/qbits-shell.css      Q-BITS AI side button and hub (Q-BITS design skill)
assets/tiles/            home-page tile artwork (SVG)
assets/fonts/            Urbanist, DM Mono, Caveat, Kalam, Homemade Apple, Mrs Saint Delafield, Gochi Hand (SIL OFL)
```

Links use plain names (`#files`, `#file-f1`, `#routing-returned`) so they work everywhere, including inside a claude.ai preview. There, Download asks before saving, and Print saves a printable copy because the preview blocks printing.

Everything you do is saved in your browser only. Use **Settings → Reset demo data** to start again.

### Notification pop-up: subject, short message and a small view of the document
Every notification about a file or letter now shows a small picture of the document – press it (or *View document*) to read every page. Next to it, the subject and a short message sit beside it, and the actions (View file, View document and the next step, such as Send to Action Officer) are in the footer. The From SAGAS pop-up shows the document the same way, with the steps View → Stamp and sign → Receive → Register.

### Plain language
Correspondence tabs are *Received*, *Marking Officer* and *Action Officer*. Tab subtitles, notification headings (*Please mark this*, *Please act on this*, *Marked and back with you*, *Back in the Registry*…) and notification messages use short, everyday wording.

### Letters show the real document
The letter page always shows the page at full width (it had collapsed to nothing for the Marking Officer). Letters that came in as a scanned PDF – the seeded letters and anything registered from SAGAS – show the real scanned pages from `sample-documents/pages/`, with comments and sticky notes on top as before; the pages move with the letter when it is filed.

### Checklist of 27 November
- **Correspondence:** tabs are Received · Marking Officer · Action Officer; each has All · Sent · **Returned**. The folio-bar chip reads *Received*.
- **Enclosures:** "Physical enclosures / kept on paper" is now **Enclosures**.
- **From SAGAS:** *Receive* needs the stamp (error otherwise) and tells the officer it is for (the only "addressed to you" notification, with a picture of the document). *Register* opens a short form: the **reference number is locked**, there is no personnel check, and you can type a cross-reference with a note.
- **Roles, not names:** other people show by title everywhere (your own name stays on your greeting and avatar). The **five Marking Officers** are Cabinet Secretary, Principal Secretary, Director General for Health, Director Human Resources and Secretary. Any Registry Officer can send for marking – extra logins: henry.kiprotich@health.go.ke (Main Registry) and rachael.nyagah@health.go.ke (HR Registry), same password.
- **Stamp and signature:** *Stamp and sign* on any letter or document (also for the Marking Officer) opens the editor – stamp and signature move and resize separately; the signature is the signed-in officer's own, added automatically, and marking a letter signs it automatically. The stamp shows the office (REGISTRY, PRINCIPAL SECRETARY…). A letter cannot go for marking until it is stamped (upload screen and letter page both say so).
- **Notifications:** cards show View with an arrow (the action is in the pop-up); a new notification plays a short sound and pops up; at sign-in a **Reminders** pop-up lists bring-ups due, overdue and coming up, letters to mark, and files an Action Officer has had for 3+ days ("You have had this file for 12 days"), with a short sound. The file page tells the Action Officer the same.
- **Send outside** is only on HR Registry files; the Central (Main) Registry does not send outside.
- **Filing** a marked letter can go into any open file, also one that is with an Action Officer (they are told).
- **Cross-references** can be typed in, with a note (upload, register and letter details).
- **Lifecycle:** files are Active, Semi-active or **Dormant** (closed or no activity for a year); filter and Reports show all three.
- **Access requests** show the service-charter answer-by date (2 working days) and Overdue.
- The Marking Officer's Overview no longer repeats an empty "Files to mark" panel.

### Designer wording fixes (from the notification wording review)
- Notification pop-ups for letters from SAGAS read "Letter for you from [organisation]" (or "Returned to [organisation]"), show the document, and offer **Open Incoming for me**; plain "Open" buttons name where they go.
- Returning a SAGAS letter tells the officer it was for, with the reason.
- Approvals use short type names (Open a file, Close a file, Dispose of a file, HR document, Memo, Approve an upload); decisions notify as "Approved: …" or "Changes needed: … [role] said: …".
- Sharing notifies "[role] shared “[title]” with you."; stamp errors read "You cannot continue without a stamp…".

### Removed: Physical File Movement and the Landing Queue
My Queue › File Movement now shows only the electronic register (no Physical File Movement Register tab), and the Overview no longer has a Physical Files tile. The Landing Queue tab, the Landing Queue button on Registries & Files and its AI suggestion are gone; old links to `#/queue?tab=landing` open My Queue. Paper files are still tracked on the Registry's **Physical Files** page in the side navigation.

### Registry Overview
Nine tiles: Upload Document, **Correspondence** (new, with the count of letters waiting), Registries and Files, My Tasks, File Movement, Outward Register, Inward Register, Files Requested, Bring Up Diary. The "File movements" panel under the tiles is removed (File Movement is still a tile and a My Queue tab).

### Stamp and sign once; roles when sending; note when a cross-reference can't be found
- **Upload:** *Stamp and sign* opens the document itself: place and resize your stamp and your signature separately, then confirm. The preview shows them where you put them, and the letter keeps them. A document must be stamped and signed before *Save and send to a Marking Officer*.
- **Once only:** after the Registry stamps and signs a letter or document it is fixed – the button reads *Stamped and signed* and it cannot be signed again (also for SAGAS letters).
- **Marking Officer:** *Sign* adds only their own signature, which they drag into place; the Registry stamp and signature stay fixed. Marking a letter adds their signature automatically if they have not signed.
- **Send to a Marking Officer** lists offices only: Cabinet Secretary, Principal Secretary, Director General for Health, Director Human Resources, Secretary.
- **Cross-references:** when a search finds nothing, *Add a note instead* opens a note (with the reference, if known); notes show as chips with a note icon.

### HR Correspondence, chat start, HR In Tray / Out Tray
- **Send to a Marking Officer** has a checkbox **HR Correspondence** – "Document is about an employee - goes to Director Human Resource Management & Development". Ticking it chooses that office.
- **Q-BITS AI chat** (pop-up and the Q-BITS AI page) starts with three groups, as in the Q-BITS design system: **Frequently asked questions**, **User guide** (getting started, how a file moves, your role, the full guide) and **Support** (report a problem with a screenshot, my reported problems).
- **HR Registry Overview** starts with **In Tray** (Files to act on) and **Out Tray** (Files I have worked on).

### Side menu in sections
The side menu is grouped under small headings with a thin line between them. Registry: **Overview** (Overview, My Queue, Incoming for me, Bring Up Diary) · **Mail management** (Upload Document, Correspondence, Inward Register, Outward Register) · **File management** (Registries & Files, File Movement Register, Access Requests, File Census, Files & Records) · **Reports** · Recent Notifications. Marking and Action Officers: Overview · Mail management (Upload Document, My correspondence) · File management (Request files, Bring Up Diary) · Reports.

### Registry Overview in two sections (withdrawn)
The Overview is back to one row of tiles, as before; the two-section layout below is no longer used.
The Registry Officer's Overview groups the tiles: **Mail management** – letters and documents (Upload Document, Correspondence, Inward Register; *View more* opens Correspondence) and **File management** (Registries and Files, Files Requested, File Movement Register; *View more* opens Registries & Files). HR Registry Officers also get **My trays** (In Tray, Out Tray) first. Outward Register, My Tasks and Bring Up Diary stay in the side menu.

### User Manual panel: Guide and Tutorial mode
The User Manual (Q-BITS AI › User Manual) opens with a **Guide / Tutorial mode** switch.
- **Guide:** search the guide, then sections that open and close, each with its icon. The section for the page you are on is open and marked **This page**.
- **Tutorial mode:** the journeys (Getting around, Receive and file a letter, Submit a file for marking, Mark, Act, Close the loop, Paper files). Starting one closes the panel and the tutorial moves through the real pages: press **Next**, or do the highlighted action yourself, and it goes on to the next step and page.

### Side menu: Correspondence drill-down, File Movement Register, File Census
Registry side menu: **Correspondence** opens and closes to show **Movement** (the Correspondence page), **From Officers** and **From SAGAS** (the Upload page on that tab, at `#/fromofficers` and `#/fromsagas`); it opens by itself when you are on one of them. **Files** now lists Registries & Files, **File Movement Register**, Access Requests, **File Census** (instead of Physical Files) and Files & Records.

## Responsive
Checked at 360, 390, 768, 1024, 1280 and 1920 px for the Registry, Marking and Action roles: no page scrolls sideways.
- Tablets (641–1199 px): Overview tiles use a smaller icon so two-line titles never run into it.
- The From SAGAS toolbar wraps inside its card.
- The My Queue / File Movement / Pending Approvals switch keeps labels on one line and scrolls sideways when narrow.
- Wide tables scroll inside their own card.

## Flip view on a file
An open file has three views beside **Folios**: the folio table, scroll through the pages, and **Flip through the file**. Flip view hides the folio table and shows the file in a manila folder one page at a time, starting at the cover; each turn rotates the page over its left edge like paper in a file. Turn pages with the arrow buttons, the folio chips under the folder (jumping several pages turns them one after another), the ← → keys, or a swipe on phones. The folio bar above the folder changes with the page, so View letter details, comments, stamp and sign still work. Motion is switched off for people who ask their device for reduced motion.

## Notification pop-up
The pop-up has one action, **View**, which opens the document (or the file, letter or page the notification is about); every action, such as Send to Action Officer, is there. **Mark as unread** stays on the left.

## Records review changes (December 2026)
- **Correspondence:** the *Received* tab is now **Pending circulation**. The Upload page is titled **Mail management**.
- **Folios:** every letter, reply or correspondence is a folio of its own – there are no 1a, 1b sub-folios. Older sub-folios were renumbered to the next whole numbers.
- **Folio transfer slip:** moving a folio that was filed in the wrong file (folio table → select → Move) asks who approved it. The letter takes the newest folio number in the right file; a **Folio transfer slip** stays in its old place with: From (old file) subject, file ref. No. and folio No.; To (new file) subject, file ref. No. and folio ref. No.; the correspondence name and ref. No.; the date; and the initiator's and approver's names and signatures. The slip format follows the draft shared; it changes easily when the final one comes.
- **Confidentiality levels:** Top Secret, Secret, Confidential, Restricted (Public and Internal are gone; they became Restricted).
- **File types:** every file is an **original** file; temporary (TY) files are removed.
- **Opening files:** every new file needs an approved file-opening request (Files & Records → Requests). A **new volume** is the exception: New File → *New volume of a file* opens it straight away.
- **Maximum folios:** a volume is full at 200 folios (Settings → Files & Records). A full volume takes no more uploads and offers *Open new volume*.
- **Closing:** the Director, Records Management approves the closing; the file then becomes **semi-active**.
- **Dormant:** a file whose subject matter no longer exists (set by the Registry – *Mark dormant*).
- **Legal hold:** a file under legal hold is suspended from disposal.
- **Disposal / National Archives:** files transferred to the National Archives record their **archival carton box number**. A disposal is complete only when the **certificate from the National Archives** is uploaded.
- **Classification:** Settings → **Classification Scheme** – upload the scheme as CSV (Code, Class, Sub-class). Uploads choose a **classification and sub-classification**.
- **HR files:** letters in HR files need an **HR letter category** (Appointment, Promotion, Leave, Discipline…).
- **Designations** are listed in order of seniority everywhere officers are listed.
- **Font style:** Settings → Preferences has Font style (Urbanist, Classic, Easy reading, Serif) beside Font size, for each user.
- **Stars** are gold whenever selected, including in the list view of files.

## Director, HR (as on the live system)
Sign in as **peter.njoroge@health.go.ke** (password Edrms@2026) – Peter Njoroge, Director, Human Resource Management & Development, a Marking Officer for HR correspondence.
- **Overview:** In-tray (files to mark), Out-tray (files I have marked), My tasks, Start new correspondence, Request files, Bring Up Diary. Below them, the **In-tray** table with *Files to mark* and *From SAGAs*; the Out-tray tile switches it to **Files I have marked** with *Marked to:* for each.
- **Marking:** open a letter → **Write your instruction**: mark to an HR officer (Training, Leave and Welfare, Establishment and Records), choose the hand (*Write in*) and size, write the instruction, add an optional sticky note. It is written on the letter in red with the Director's signature and the date.
- **Send to HR:** HR correspondence goes straight on to the **Head of HR Records**, not back to the main Registry. The Head of HR Records (rachael.nyagah@health.go.ke) files it in the personnel file and sends it to the HR officer.
- Personnel letters carry the officer's **P/NO** and an **HR letter category**.

## Demo sign-ins on the login page
The login page lists every demo account under **Demo sign-ins** (password Edrms@2026). Choosing one fills in the email and password; press **Sign In**.

## Head of HR Records (made easier than the live role)
Demo sign-ins are now: Registry Officer (John Kimani), Principal Secretary (Vera Wambui), Head, National Vaccination Services – Action Officer (Virah Creates), Director, HR (Peter Njoroge) and **Head of HR Records (rachael.nyagah@health.go.ke)**. The HR Registry Officer and the second Registry Officer logins are removed; digit holders and the system admin come later.
- **Overview**: as on the live system, one amber alert – **"N personnel files need to be opened"** – lists each P/NO, name and waiting letter with *Open the letter*, and a **Request a personnel file** button (it shows only when files are missing). Tiles below: In-tray, Personnel Files, Incoming Register, File Requests, Transfers, Digit Holders, Start new correspondence, Approvals, Bring Up Diary.
- **Side menu (HR Records):** Overview · Personnel files · Digit holders · In-tray · Out-tray · Bring Up Diary · File requests.
- **Human Resource Records page:** Personnel files · Incoming register · File Requests · Transfers. Personnel files is laid out as on the live system – New Personnel File, search P/NO or name, Sort, Show, registry, Status, **Digit** (new: filter by the last digit of the P/NO, with each digit's holder) and grid/list – then the HR Registry folder and the file covers.
- **Digit holders, In-tray and Out-tray** are their own pages from the side menu.
- **Filing an HR letter**: the letter marked by the Director, HR comes straight here. The personnel file is found by **P/NO**, so filing is one button ("File as folio 2"); then send it to the HR officer it was marked to. If there is no personnel file yet, the letter says so and offers "Ask to open the personnel file" (or "Open it now" once approved).
- **New personnel file**: P/NO, name, **Job cadre (required)** and designation; the digit and its holder show as you type the P/NO. The Director of Records approves it; then it opens with one click.
- **Digit holders**: digits 0–9, each with one holder (the last digit of the P/NO). Digits with no holder are flagged.
- **File requests**: grant for 3–30 days or decline. **Transfers**: out (authorise, with a document checklist and a warning for missing ones) and in (registers and opens the personnel file).
- **No From SAGAS** for this role.

## Messages and Overview icons
- Messages (for example "Signed in as…", "Filed as folio 2") show as a **banner under the top bar**. It stays until you close it (×), until the next message replaces it, or until you move to another page.
- The Overview tile icons are smaller (about half their earlier size), and the tiles are shorter.

## From SAGAS: Acted on
Upload › From SAGAS has an **Acted on** status and tab. A SAGA letter moves there once its file comes back from the Action Officer. **Send to the SAGA** opens a short form: it goes to the address the SAGA sent from, with its EXT reference; choose the letter to send (the Action Officer's reply first, or the stamped letter) and edit the message. The status then reads **Sent to the SAGA** (with the date), the officer is notified, and the letter's details show what was sent and when. The From SAGAS badge counts new letters and those acted on.

## File plan (classification) for new files and filing
The ministry's file plan (from the shared sheet) is built in: **class › sub-class › file › sub-file**, read from the reference number – e.g. `SDMS/ADM/1` Administration › `SDMS/ADM/1/1` Administration General › `SDMS/ADM/1/1/15` Records Management; `SDMS/HR/5/1/13` Staff Establishment › `SDMS/HR/5/1/13/1` Accountants. Classes with no sub-class (Medical Institutions, Accounts, Supply Chain Management) go straight to their files.
- **New File** and **Open a new file** start with the file plan: choose the **class**, then the **sub-class** (if it has one), then the **subject of the file** – pick one from the plan or type a new one; a new subject gets the next number under its sub-class (e.g. `SDMS/ADM/1/2/37`) and joins the file plan when the file is created. If the subject has sub-files (e.g. Staff Establishment), choose the sub-file. If the file is already open it says so and points to it (or to *New volume*). Otherwise **Send for approval** goes to the Director of Records from the same form; once approved, **Create file** (also from Files & Records → Requests).
- **Maximum folios per volume** is set on each new file (default from Settings). When a volume fills, the **next volume opens automatically** – on upload, when filing a letter, and when moving folios.
- **Filing a letter** (Registry, after marking) and **moving a folio to the right file** use the same steps: class › sub-class › file › sub-file, then it goes into the open volume. Files not in the plan are listed under *Files not in the file plan*.
- **Settings → Classification Scheme** shows the file plan as a tree (with links to open files) and takes an upload as CSV with two columns, *Name, Reference Number* – the same layout as the shared sheet.
- The upload form has **no classification** fields (as asked); HR letters still take an HR letter category.

## Correspondence page (as on the live system)
- One glass bar of tabs – **Pending circulation**, **Marking Officer**, **Action Officer** – the open tab white, each with a red count.
- Under it, joined filter segments with counts: Marking Officer → **All · Sent · Marked**; Action Officer → **All · To send · With Action Officer · Actioned**. *To send* lists letters already filed and waiting to go to the Action Officer (two in the demo), each with **Send to Action Officer**.
- Rows show the letter or document with its file reference and the sender's reference (e.g. `MOH/ADM/011 · Ref ACME/TND/2026/12`).

## Review list (14 Dec)
- **Landing Queue removed** – uploads join the file straight away as the next folio.
- **Edit user** (Settings › User Management): a phone number is optional; a user can be updated without one.
- **Reason for opening a file** – only two: *The subject does not have a file yet* (needs the Director of Records' approval) or *The file exceeds 200 folios* (a new volume, no approval). Both in New File and in File opening & closure requests.
- **Reasons for closing** – Matter concluded · The file exceeds 200 folios (continued in a new volume) · Superseded by another file (choose the file that replaces it; the closed file points to it).
- **Closed File Register** (File management) – every closed file, date, reason, who approved, stage, location; Excel download.
- **Stages** are Current, Semi-Current and Non-Current, separate from Open/Closed. A closed file is not dormant.
- **Registries & Files** header: Upload · File opening & closure request · New File.
- **Mail management**: an Upload button, then the Correspondence drop-down (Movement, From Officers, From SAGAS, Inward and Outward Registers).

## System Administrator (demo sign-in: joy.achieng@health.go.ke)
Built from the live Admin Center (Users, Roles, Security Audit, Organization Settings, Routing roles), made simpler:
- **Overview** – an amber "needs your attention" box (repeated failed sign-ins → Block this address; users with two-step sign-in off → Turn it on), tiles, and the latest sign-ins.
- **Users** – search and filter; Create user / Edit (phone number optional) / Deactivate–Activate; two-step sign-in on each user.
- **Roles & routing** – the live Roles list and Routing roles page in one: change a role's routing job in the row; New role / Edit (name, initials, routing job, secretary to, description). The routing job sets the page the role opens on.
- **Security audit** – totals, plain results (Signed in, Code sent, Wrong password, Blocked), a warning per suspicious address with Block / Unblock, and the log with filters.
- **Organisation settings** – cards for Routing roles, Org stamps, Signing & stamping security, File plan, Users and Security audit.
- **Org stamps** – stamp images and who may apply each one; **Signing security** – one-time code switches for signatures and stamps.
The admin only sees the admin pages, Settings and Q-BITS AI.

## Responsiveness
Checked every page for every role at 360, 390, 768, 1024, 1280 and 1440 px wide: nothing scrolls sideways.
- Below 1100 px the Q-BITS AI hub is a round teal button, so it never covers row actions (Review, Send, Dispose); pages keep room at the bottom for it.
- Registries & Files toolbar on phones: search on its own row, Sort / Show / Stage / Registry two per row, view toggle at the end.
- Joined filter segments (Correspondence, From SAGAS) and the Correspondence tabs scroll sideways inside their bar instead of being clipped.
- Selects, the file plan tree and Org stamps fit any width; phone numbers don't break across lines.


## Main colour back to teal (18 Dec)
The login-blue main colour and the blue-to-white side nav were undone: the main colour is teal **#007F7B** again. Kept from that round: white text on the side-nav Upload button, and the User Manual's open tab in the main colour.

## EDRMS Learning Portal (`portal/index.html`)
A tutorial portal: one learning path per demo role (Registry Officer, Marking Officer, Action Officer, Director HR, Head of HR Records, System Administrator), 32 short lessons with numbered steps, "Where" in the menus, a tip and a "Try it now" link to the mockup with the demo sign-in; a quick check quiz per path, glossary, FAQ, search, and progress ticks kept in the browser. Teal Q-BITS look, works on phones.
- **Live screens (23 Dec):** the portal now carries the working mockup (built into `app/` by `portal/build.sh`). Each lesson shows the real screen beside its steps, signed in as that role; pressing a step moves the screen there and rings the button to press (opening a dialog first where needed). The home page's "How a letter moves" steps open each stage's screen. The mockup accepts `?as=<person id>&embed=1`, and `window.edrmsSpot(selector)` does the highlighting.

## Physical file movement, HR Digit Holder, portal device views (23 Dec)
- **File Movement Register** has two tabs: **Electronic File Movement** and **Physical File Movement** (also in the side menu as *Physical File Register*). Each physical row shows where the paper file is *and* where its electronic copy is.
- **Receipt must be confirmed:** a handed-over paper file is *On its way* until the receiver presses **I have it** (an amber box on their Overview, or *Acknowledge receipt* on the register). **I don't have it** turns the row red. Only the receiver sees the confirm buttons.
- **HR Digit Holder** (demo sign-in: lucy.wairimu@health.go.ke, digits 1 and 6): Overview with requested files; **File requests** – *Handed to Head of HR* (she must confirm she has it) or *Missing* with a note; **Tracing** – room, cabinet, shelf, who has the file now, *Update location* and a dated *History*; **Missing files** with *Found it*. The Head of HR Records sees what the digit holder did on each request.
- Personnel files added for P/NO 21324543111 (Brian Kioko Mutua) and 2007021146 (Rose Awuor), matching the demo letters.
- Director HR's **Out-tray**: the *Back to In-tray* button is removed.
- **Learning Portal:** a screen-view switcher – Desktop, Laptop, Tablet, Fold (open), Fold (cover), Flip phone, Phone; a new HR Digit Holder path and lessons on physical movement; the big screen on the home page is gone (the journey steps open their lessons). The screen now signs in with `#portal=<person id>` and takes steps as messages, so it works inside Claude.

## Task progress tracker – To do items (28 Dec)
From the client's *EDRMS TASK PROGRESS TRACKING* sheet. Most of it is in `js/tracker.js` (loaded last).

**Q-BITS: View in system.** Everything Q-BITS brings from the system has a **View in system** link to the screen it lives on: each task (letters, approvals, access and file requests, handovers, sign-in alerts, overdue files), each document (opens the folio), each file, the movement track and the done cards.

**Registry & correspondence**
- Black tooltips, on hover and keyboard focus.
- Reminders: marked letters not filed after 2 days; letters pending circulation after a day; files past the Service Charter.
- Service Charter: a file with an Action Officer more than **10 working days** is overdue. Ask Q-BITS "Overdue files": send reminder 1, 2, 3 of 3, then **Escalate to the supervisor**. The Action Officer gets a Service Charter reminder too.
- Declining access needs a reason (system and Q-BITS); the officer is told why.
- Send to an Action Officer: **Also send to** other officers at the same time. Each gets a copy to act on and can see the file.
- Filing into a closed, disposed or Non-Current (dormant) file is refused with an error.
- Every correspondence has a unique number (CR/26/0001); letters keep IN/26/xxx.
- Registry can **Edit details** of a letter not yet filed (subject, sender, reference, date, pages, enclosures). Changes are logged.
- Settings › **Out of office**: dates, stand-in, message. The stand-in gets a copy of every notification; the section head is told.
- Files & Records › Files › **Import existing files** (one per line or a CSV). Then **All existing files are captured** – after that, new files need an opening request.

**HR & digit holders**
- The Head of HR cannot **Grant** a file request until the physical file is released and confirmed on the Physical File Register. **Not here – tell them** sends feedback.
- Digit holder: **In-tray** and **Out-tray**. **Released**, **Not released** (with the reason) or **Not found** – the officer who asked is told. Files come back through the Head of HR and the digit holder acknowledges them.
- Digit holder delegation (until a date).
- Transfer out dispatches the file straight away (no approval step). Transfer in records where it came from: another ministry, a county or an institution.
- The Secretary cannot act on letters; the PS can let the Secretary type and stamp for them (Settings › Out of office).

**SAGA portal** (Upload › From SAGAs › **See the SAGA portal**)
- Send a document: organisation, **document type**, **document title**, contact person (name, phone, email), file, message, **Send to Registry**.
- My submissions with **Select all / Unselect all**, download selected, download the **acted document**.
- Templates to use or download. Notifications: the message, then a **View** button.
- Registry side: "New" is now **To view**, with a View button; contact person and document type shown.
- Sticky notes now appear in notifications as **Sticky note** with the document; a note to everyone tells whoever holds the file.

**Visibility & disposal**
- Comments on documents sit on a soft paper background; signature with the role under it in the system font.
- A sticky note for everyone can be taken off by whoever holds the file.
- Files & Records › **Due for disposal**: closed and Non-Current files, the most recent first. Legal hold is placed here only.
- A Registry Officer only sees their own registry's files in the closure request (no HR files for the Main Registry).
- Dropdown and location text stays dark on glass.

Not built (add-ons): Supplier Portal; templates and diagrams for MOH to send.
