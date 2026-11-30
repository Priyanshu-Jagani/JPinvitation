# Jeegnasha & Parth · Wedding invitation

Gujarati wedding invitation sourced from the printed Kankotri. The images are original decorative illustrations. The dates, venues, and family information are editable in `index.html`.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`. Music starts only when a guest presses the music button.

The RSVP form opens a prefilled message in WhatsApp using the invitation's first contact number. Guests review and send the message in WhatsApp. Verify that the number can receive WhatsApp messages before distributing the link. The map button opens a search for the printed venue address.

## Deploy to Vercel

Import `Priyanshu-Jagani/JPinvitation` as a new Vercel project. Choose the **Other** framework preset, keep the repository root, and leave build and install overrides disabled. Deploy and use the production URL to share the invitation.
