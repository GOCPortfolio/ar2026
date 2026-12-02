# Ashezi & Reuben: Wedding Invitation Website

An animated, mobile-first invitation: sealed envelope opening, photo slider, countdown, venue maps, story, gallery, RSVP with a **personal QR entry pass**, gifts, FAQ and vendors.
No frameworks and nothing to install: just open the files, or put the folder online.

---

## 1. What is in the folder

| File / folder | What it is |
|---|---|
| `index.html` | The page itself (rarely needs editing) |
| `styles.css` | Looks. The colours are at the very top |
| `script.js` | **All your wording and settings are in the `CONFIG` block at the top** |
| `checkin.html` | The door check-in page for your staff (scan a guest's QR, see "WELCOME") |
| `google-apps-script.gs` | The code that saves RSVPs into a Google Sheet and verifies QR codes |
| `set-url.py` | One command to put your real web address in the right places |
| `assets/` | Photos, florals, music, icons. See section 4 |

## 2. Changing words and details (CONFIG)

Open `script.js` in any text editor (Notepad is fine). Everything between `const CONFIG = {` and the line that says *APP CODE* is yours to edit: names, parents, date, venue, colours, story, toast, phone numbers, bank details, vendors, FAQ answers.
Keep the quote marks and commas exactly as they are, and change only the words inside the quotes.

### Still to fill in (marked `TO CONFIRM` in `script.js`)
1. **Your live web address**: `site.url` (use `set-url.py`, section 6).
2. **Check the map pin**: the venue is set to "Mbakoh Garden Hall, Keffi/Abuja Bypass, Akwanga". Tap "Open in Google Maps" on the live site; if the pin is wrong, paste the hall's Google Maps link into `mapsUrl` in `venues`.
3. **Developer WhatsApp number**: `developer.whatsapp` is set to `2348027134537` (international format, no `+`). It powers the "Chat with us on WhatsApp" button in the FAQ.
4. **Contact person's name**: `contact.personName`.
5. **Which numbers are RSVP lines**: `contact.callNumber` is used for "Call to RSVP" and WhatsApp (08134081299). `otherLines` (08118147035, 08084881405) appear in the FAQ.
6. **Guests of Honour**: Father of the Day, Chairman of the Day (written "Dr. Pro S.Y. Umar": change to "Prof." if that is what is meant) and Chair Lady of the Day.
7. **Vendor spelling**: check every vendor name.
8. **Gift message** (a warm default is in place).
9. **The music**: see section 5.
10. **Hashtag**: `#A&R2026` is shown as given. The `&` stops it working as a clickable hashtag on Instagram/TikTok. Consider `#AandR2026`.

## 3. Photos

Photos live in `assets/`. To replace one, save your new photo (WebP or JPG) with the **same file name**.

| Names | Used for |
|---|---|
| `hero-0.webp` to `hero-4.webp` | The five photos that fade into each other at the top |
| `envelope-card.webp` | The photo that slides out of the envelope (about 6:7, 900px wide) |
| `story-1.webp` to `story-3.webp` | Our Story |
| `g01.webp` … `g13.webp` and `g01-sm.webp` … | Gallery (big photo + small thumbnail) |
| `floral.webp`, `floral-sm.webp` | The blue flowers cut from your design (transparent) |
| `og-image-2.jpg` | The picture shown when the link is shared on WhatsApp |

To add or remove hero photos, edit the `hero.slides` list in `CONFIG`. To change the gallery, edit `gallery`.
The photographer's watermark was removed from the hero, envelope and most gallery photos. A small signature may remain on a few WhatsApp-sized pictures. Photo credit in the footer reads *Perfect Job Delivery*; change it in `footer.photoCredit`.

## 4. RSVP with QR codes: Google Sheet setup (step by step)

**How it works for guests:** a guest fills the RSVP form. If they accept, the site creates a **unique code** (like `AR26-K7QM-4XD9`), shows it as a **QR code** on their screen, and saves it in your Google Sheet. They can save the QR image to their phone. On the wedding day your door staff open `checkin.html`, scan the QR with the phone camera (or type the code), and see the guest's name, how many people it admits, and whether it was already used.

**Set up (about 10 minutes):**
1. Go to <https://sheets.google.com> and create a blank sheet. Name it *Wedding RSVPs*.
2. Click **Extensions → Apps Script**.
3. Delete everything in the editor and paste the whole of `google-apps-script.gs`.
4. **Change the staff PIN** near the top (`CHECKIN_PIN`). Door staff will type this on `checkin.html`. Keep `EXPECTED_PREFIX` as `AR26` unless you change `rsvp.ticketPrefix` in `script.js`.
5. Click **Deploy → New deployment → Select type: Web app**.
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
6. Click **Deploy**, approve the permissions (Google may show "unverified app": choose *Advanced → Go to project*), and copy the **Web app URL**.
7. In `script.js`, paste that URL: `rsvp: { endpoint: "PASTE-HERE", ...`
8. **Test with a real submission** on your live site. A new row should appear in the *RSVPs* tab, and the guest's screen should say "✓ Confirmed on the guest list".
9. **Any time you edit the Apps Script, redeploy:** *Deploy → Manage deployments → pencil → Version: New version → Deploy.* (The URL stays the same.)

**On the day:**
- Open `https://YOUR-SITE/checkin.html` on the door phone, type the PIN once, then scan guests' QR codes with the phone's camera. The link opens the page with the code filled in.
- Tap **Admit & mark as arrived**. Scanning the same QR again shows **ALREADY CHECKED IN**.
- The sheet also fills in *Checked in* and *Checked in at* columns, and the page shows totals (arrived / expected).
- Backup: if a guest has no QR, search their name in the sheet.
- Guests who decline get no QR. Repeat RSVPs from the same phone number are flagged in the *Notes* column. Each QR stays valid on its own.

Keep the sheet private: it holds guests' phone numbers. The staff PIN is the only thing protecting check-in details, so choose one that is not guessable and change it after the wedding.

## 5. Music

`assets/music.mp3` is the track you supplied ("I Need You", Mark Anthony), compressed to about 1.5 MB. Make sure you have the right to use it publicly.
To make a big file smaller (aim for under about 1.5 MB), with ffmpeg:

```
ffmpeg -i your-song.mp3 -ac 2 -b:a 96k assets/music.mp3
```

Use only music you have the right to use. Songs by famous artists are copyrighted. Instrumental or licensed tracks are safest.
Music starts when the guest taps the seal (browsers require a tap) and the speaker button at the top right mutes it; the choice is remembered.

## 6. Link preview (WhatsApp, Facebook, Twitter) and your web address

These tags need your **real, full web address**. After your site is online, run this once from inside the folder (needs Python):

```
python3 set-url.py https://USERNAME.github.io/REPO/
```

It updates the four places that matter: `canonical`, `og:url`, `og:image` and `twitter:image` in `index.html`, plus the share link in `CONFIG.site.url`. (If you prefer, edit those by hand.)

The preview text is exactly *"You are invited to celebrate our union in marriage."* with the envelope picture `assets/og-image-2.jpg`.
**WhatsApp remembers old previews.** If you change the picture later: rename it (for example `og-image-3.jpg`, and update the two image lines), or share the link with `?v=2` on the end, then open the Facebook Sharing Debugger (<https://developers.facebook.com/tools/debug/>) and click **Scrape Again**.

## 7. Putting the site online (free)

**GitHub Pages**
1. Create a GitHub account and a new public repository (e.g. `wedding`).
2. Upload **all the files in this folder** (keep the `assets` folder).
3. *Settings → Pages → Source: Deploy from a branch → main / (root) → Save.*
4. After a minute your address is `https://USERNAME.github.io/wedding/`. Run `set-url.py` with it, then upload the two changed files again.

**Netlify:** go to <https://app.netlify.com/drop> and drag the whole folder in. **Vercel:** import the repository or upload the folder.

**Custom domain:** buy a domain, then at the domain's DNS settings add the records your host tells you (GitHub Pages: four `A` records to GitHub's addresses plus a `CNAME` for `www`). After it works, run `set-url.py` with the new `https://yourdomain.com/` and re-upload.

## 8. Personalised guest links

Add `?guest=Name` to the link and that guest sees "Dear Name" on the envelope and card, and their name is filled into the RSVP form.
Spaces become `%20` and `&` becomes `%26`. Example: `https://YOUR-SITE/?guest=Mr%20%26%20Mrs%20Obi`.
Add `?nointro` to skip the envelope (for testing).

## 9. Before you send the link to guests (checklist)
1. All `TO CONFIRM` items replaced (section 2).
2. Real music file in `assets/music.mp3`.
3. RSVP endpoint pasted and one real test RSVP appears in the Sheet; QR check-in tested with `checkin.html`.
4. `set-url.py` run with your live address; `og-image-2.jpg` opens in a browser.
5. Facebook Sharing Debugger shows the envelope; test the link in a fresh WhatsApp chat.
6. Open on a real iPhone (Safari), an Android phone (Chrome) and a laptop.
