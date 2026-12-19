export interface Highlight {
  id: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
}

export const highlights: Highlight[] = [
  {
    id: "inbox",
    kicker: "Inbox",
    title: "Every thread, already sorted",
    body: "The home screen is Messages. Favorites sit under their own heading. A draft replaces the preview, in the accent color. A group shows a face for each person.",
    points: [
      "Unread counts, a blocked pill, and a custom notification mark live on the row",
      "Press and hold to favorite, block, or delete",
      "Pull to refresh reads the phone’s message store again",
    ],
    image: "/shots/inbox.jpg",
    alt: "The Steamboat inbox with Maya Chen under Favorites, a draft for Luis Ortega, and a group thread",
  },
  {
    id: "contacts",
    kicker: "New message",
    title: "Start from the people you already have",
    body: "The new-message button opens Contacts. Names and numbers come from the phone. A number with no contact uses a silhouette and the formatted number.",
    points: [
      "Search the list, then pick a number",
      "Several people start a group, which goes out as MMS",
      "Add or link a contact later from the thread menu",
    ],
    image: "/shots/contacts.jpg",
    alt: "The contact picker with Maya Chen and Luis Ortega selected to start a group, and Message in the top bar",
  },
  {
    id: "groups",
    kicker: "Groups",
    title: "A name you choose, and who reacted",
    body: "Give the group a name and it replaces the list of people in the title. The faces stay. When the others react, their emoji land on the message together.",
    points: [
      "The name is a label in Steamboat. It is not sent to the carrier",
      "Clear the name and the title goes back to the people",
      "Tap the stack to see who sent each reaction",
    ],
    image: "/shots/group.jpg",
    alt: "A group named The dock, with Priya’s message and reactions from Luis, Priya, and you",
  },
  {
    id: "media",
    kicker: "Photos, video, and audio",
    title: "Several photos in one message, and video that plays in the thread",
    body: "Several photos share one bubble as a collage. Two sit side by side, and three or more use one tall picture beside two stacked ones. A video fills that bubble too, with the play button on the frame.",
    points: [
      "A tap opens the full-screen viewer, with copy and save",
      "Video and audio play without leaving the conversation",
      "A contact card is a message too: choose the details, and the card arrives with a name",
    ],
    image: "/shots/media.jpg",
    alt: "An incoming message with three photos, and an outgoing video of a kingfisher",
  },
  {
    id: "reactions",
    kicker: "Reactions",
    title: "Tap back without a new text",
    body: "Press and hold a message. The bar offers six tapbacks, a custom emoji, and the rest of the actions: forward, pin, note, and copy.",
    points: [
      "The size of the bar is Small, Medium, or Large",
      "A stack of reactions opens the list of who sent each one",
      "A failed message can be retried from the same bar",
    ],
    image: "/shots/reactions.jpg",
    alt: "The reaction bar held over Priya’s message: heart, thumbs, laugh, emphasize, question, and more",
  },
  {
    id: "search",
    kicker: "Search",
    title: "Find the line, not just the thread",
    body: "Search walks message history. Each match is its own row, newest first, with the term highlighted. Opening a result scrolls to that message.",
    points: [
      "The pin filters to pinned messages",
      "The folder filters to photos, video, and audio",
      "A note saved on a message can show under the excerpt",
    ],
    image: "/shots/search.jpg",
    alt: "Search results for dock, with the matched word highlighted in a group thread",
  },
  {
    id: "pins",
    kicker: "Pins, favorites, and notes",
    title: "Keep the one line you need",
    body: "A favorite is the whole conversation, and it rises under Favorites. A pin is one message, with a bar at the top of the thread and an optional note.",
    points: [
      "The pin bar stays visible while you scroll the history",
      "The same note shows up again in search",
      "Pinned messages across every conversation have their own filter",
    ],
    image: "/shots/pins.jpg",
    alt: "Maya Chen’s thread with the pin bar on Leaving now, marked 1/2, and that pinned message below it",
  },
  {
    id: "notes",
    kicker: "Notes",
    title: "A reminder on the message",
    body: "Add a note from the message menu. It sits on the bubble, under the text. An incoming message can carry one, and so can a message you sent.",
    points: [
      "The note is only in Steamboat. It is not sent",
      "It stays on the message if you unpin it",
      "Tap the note to change it or remove it",
    ],
    image: "/shots/note.jpg",
    alt: "Maya Chen’s incoming message, The bakery on Pine saved you a slice, with the note The lemon one",
  },
  {
    id: "later",
    kicker: "Send later",
    title: "Write it now. Send it on time.",
    body: "The clock beside the field is Send later. Pick a day and a minute. Until then you can change the time, send it now, or drop it.",
    points: [
      "The first schedule asks for an exact alarm if Android has not granted one",
      "The field also attaches a photo, a file, a contact, a quick reply, or a map link",
      "Send stays quiet until there is text or an attachment",
    ],
    image: "/shots/composer.jpg",
    alt: "A scheduled message, See you when they open, labeled Sends Dec 16 9:00 AM, above the composer clock",
  },
  {
    id: "links",
    kicker: "Links",
    title: "What a tap does, and when a card appears",
    body: "General is what happens when you tap a link: Open, Copy, or Ask. Social Preview is when a card is fetched: Always, Never, or Ask. A preview that is already saved stays on the message.",
    points: [
      "Always fetches a card when the message is shown",
      "Never does not fetch another. The saved card stays",
      "Ask waits until you tap Show preview",
    ],
    image: "/shots/links.jpg",
    alt: "Link settings with Open selected, and Show previews set to Always, Never, or Ask",
  },
  {
    id: "location",
    kicker: "Location",
    title: "Share where you are, as a link",
    body: "When location is allowed, the map button inserts an OpenStreetMap or Google Maps link at the cursor. The choice is in Settings, and sharing can be turned off.",
    points: [
      "An approximate location is enough",
      "Steamboat does not ask for location during first-time setup",
      "The link can carry a preview, like any other link",
    ],
    image: "/shots/location.jpg",
    alt: "Location settings with sharing on and OpenStreetMap selected",
  },
  {
    id: "notifications",
    kicker: "Notifications",
    title: "Sound, vibration, or neither",
    body: "Choose silent, or sound, vibration, both, or the system default. Limit sound and vibration to part of the day. The notification still appears.",
    points: [
      "Pick the notification sound and hear it before you keep it",
      "A conversation can override the app-wide choice",
      "The icon after Messages shows the app-wide setting, and a custom thread shows its own",
    ],
    image: "/shots/notifications.jpg",
    alt: "Notification settings with System selected and the Carbonate sound",
  },
  {
    id: "replies",
    kicker: "Quick replies",
    title: "Two words, on the notification",
    body: "The first two saved phrases sit beside Reply on a new message. The same list fills the composer from the thread. Each saved phrase is 15 characters or less.",
    points: [
      "You can keep eight",
      "A reply you type on the notification can be up to 143 characters",
      "Order in the list is the order on the shade",
    ],
    image: "/shots/quick-replies.jpg",
    alt: "Quick replies set to On my way and OK, each with a character count",
  },
  {
    id: "themes",
    kicker: "Themes",
    title: "Fifty-seven palettes, one wash",
    body: "Each theme is a three-stop gradient. Sample bubbles show the incoming and outgoing colors before you commit. Text is chosen from the palette so it stays readable.",
    points: [
      "This site wears the same palettes. Steamboat is the default",
      "The list in the header is the list shipped with the app",
      "A theme whose framework does not match this version of the app stays hidden",
    ],
    image: "/shots/themes.jpg",
    alt: "The theme library, each card a gradient with palette dots and Hello and Hi bubbles",
  },
  {
    id: "watermark",
    kicker: "Display",
    title: "A picture, barely there",
    body: "A watermark is a faint picture behind the inbox, conversations, and settings. A theme can supply up to three of its own, or you can use a picture of yours.",
    points: [
      "Transparency runs from 5% to 50%",
      "Fit it to the width, the height, or the whole screen, or leave it at its own size",
      "Choosing a theme that has a picture selects that theme’s default",
    ],
    image: "/shots/watermark.jpg",
    alt: "Watermark settings in Atlas, with the octopus, betta, and angelfish pictures, the angelfish selected and showing faintly at 10 percent",
  },
];
