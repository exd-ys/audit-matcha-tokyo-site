export type Finding = {
  rank: number
  id: string
  title: string
  impact: 1 | 2 | 3
  effort: 1 | 2 | 3
  score: string
  body: string
  img?: { src: string; alt: string }
}

export const findings: Finding[] = [
  {
    rank: 1,
    id: "A13",
    title:
      "The loyalty card says “10 leaves away” while the rules put the next tier at 91",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "The card shows 0 leaves and “10 matcha leaves away from Matcha Madeleine.” “How It Works” lists Matcha Madeleine from 91. The progress bar is one light colour from end to end. Cause unknown; may be a staging placeholder.",
    img: { src: "37-loyalty-program", alt: "Loyalty program screen" },
  },
  {
    rank: 2,
    id: "A2",
    title:
      "No leaves earned shown at checkout or on the order; the earn rule is hidden on another screen",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Checkout lists store, time, item, vouchers and payment, then Place Order, with no “you’ll earn N leaves” line. The rule (1 leaf per ₱50) is on the Loyalty Program screen under How It Works. A ₱195 order would earn 3 if the app rounds down.",
    img: { src: "27-checkout", alt: "Checkout screen" },
  },
  {
    rank: 3,
    id: "A3",
    title: "Empty states are inconsistent: only the Basket offers a next step",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Basket says “Looks like you haven’t added anything yet.” with a Browse Menu button. Orders says “Your orders will show up here.” and stops. Notifications offers a Refresh link and a disabled Mark all as read.",
    img: { src: "18-orders-tab", alt: "Empty Orders tab" },
  },
  {
    rank: 4,
    id: "A9",
    title: "The system Back key from nested screens lands on Home",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "From the basket (opened from Orders, twice), a wallet transaction and My Wallet, the system Back key returned to Home. The on-screen arrow was not tested, so this may affect only the system key.",
    img: {
      src: "34-back-test-3-landed-on-home",
      alt: "Home after pressing Back",
    },
  },
  {
    rank: 5,
    id: "A11",
    title: "Two store lists disagree on “Closed”; two stores share one photo",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Select Store lists the nearest store first with a “Closed” tag. A minute later the Stores tab lists the same store with a Pickup chip and no Closed tag. The time may explain it, but the app doesn’t say.",
    img: { src: "15-after-pickup", alt: "Select store list" },
  },
  {
    rank: 6,
    id: "C3",
    title:
      "Place Order is grey and disabled with no message saying what is missing",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Place Order stays grey until a payment method is chosen, and nothing on the screen says so. The “Choose Payment” row is a plain “+”.",
    img: { src: "27-checkout", alt: "Checkout with disabled Place Order" },
  },
  {
    rank: 7,
    id: "C2",
    title:
      "Grey text is 3.3 to 1 and brand green 3.0 to 1 on white, below the 4.5 to 1 needed",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Measured from sampled pixels: about 25 pairs of grey and green text, none reaching 4.5 to 1. Covers captions, links, prices, chips and the active tab. Likely one colour-token change.",
    img: { src: "13-home", alt: "Home screen" },
  },
  {
    rank: 8,
    id: "C1",
    title:
      "Stepper and “+” buttons measure about 24 dp; Android asks for 48 dp",
    impact: 2,
    effort: 1,
    score: "2.0",
    body: "Visible size only: the real hit area may be larger. The bottom navigation (about 81 dp) passes.",
    img: { src: "27-checkout", alt: "Checkout steppers" },
  },
  {
    rank: 9,
    id: "A15",
    title: "A completed ₱195 wallet order earned no leaves (cause unknown)",
    impact: 3,
    effort: 2,
    score: "1.5",
    body: "Order #2580 moved to Completed, and 37 minutes after it was placed the card still showed 0 leaves. It may be a staging setting, a delay, wallet orders not earning, or a screen that doesn’t refresh.",
    img: {
      src: "41-loyalty-after-completed-order",
      alt: "Loyalty card after the order",
    },
  },
  {
    rank: 10,
    id: "A5",
    title: "Seven taps to checkout, and the first four repeat on every visit",
    impact: 3,
    effort: 2,
    score: "1.5",
    body: "Menu, Pickup, a store, Select this store, then +, Add to Basket, Checkout. The order-mode sheet showed again on a second visit in the same session.",
    img: {
      src: "30-menu-sheet-second-visit",
      alt: "Order-mode sheet shown a second time",
    },
  },
  {
    rank: 11,
    id: "A6",
    title:
      "A store that looks open can show every drink “Unavailable”, with no reason",
    impact: 3,
    effort: 2,
    score: "1.5",
    body: "At Parqal every Popular drink was Unavailable while the picker didn’t mark the store closed; MOA had the same drinks available. Cause unknown; may be staging data.",
    img: {
      src: "24-menu-parqal-unavailable-manila-time",
      alt: "Menu with every item unavailable",
    },
  },
  {
    rank: 12,
    id: "A4",
    title: "A guest who declines location is stopped at a screen with no skip",
    impact: 3,
    effort: 2,
    score: "1.5",
    body: "Seen once, before location was granted: after Don’t allow, the same explainer returned, and a second Continue opened system settings. Not re-tested afterwards.",
    img: {
      src: "09-after-location-denied",
      alt: "Location screen after denying",
    },
  },
  {
    rank: 13,
    id: "C4",
    title:
      "The completed order ends on “Share Your Feedback”: no reorder, no leaves, no thank-you",
    impact: 3,
    effort: 2,
    score: "1.5",
    body: "The last screen of an order is a receipt. It is the clearest evidence in the app for a one-tap reorder idea.",
    img: { src: "40-completed-order-detail", alt: "Completed order screen" },
  },
  {
    rank: 14,
    id: "A1",
    title: "The wallet was offered at ₱0.00 with no hint or top-up",
    impact: 2,
    effort: 2,
    score: "1.0",
    body: "My Wallet listed with ₱0.00 beside Card / E-Wallet, with no note that it couldn’t cover ₱195 and no top-up shortcut. Seen before the top-up.",
    img: { src: "28-payment-chooser", alt: "Payment chooser" },
  },
  {
    rank: 15,
    id: "Minor",
    title:
      "A8, A10, A12, A14, C5, C6: empty Notifications, four money formats, Delivery taking half the space, “Pick Up Order” label, two selected-state styles, a destructive dialog styled as primary",
    impact: 1,
    effort: 1,
    score: "1.0",
    body: "Full detail for each is in the findings file. None blocks a task, and each is a copy, label or style change.",
  },
  {
    rank: 16,
    id: "A7",
    title: "Customising is Hot or Iced plus a note only",
    impact: 2,
    effort: 3,
    score: "0.7",
    body: "No size, sweetness, milk or add-ons. More an opportunity than a defect; whether more options exist in the menu data needs the team.",
    img: { src: "25-product-details", alt: "Product details" },
  },
  {
    rank: 17,
    id: "C7",
    title:
      "iOS-style chevrons, square controls and an uneven status-bar scrim against Material",
    impact: 1,
    effort: 2,
    score: "0.5",
    body: "Judged by eye against Android guidance, from screenshots only.",
  },
]

export const heuristics: { label: string; score: 2 | 3 }[] = [
  { label: "Visibility of status", score: 3 },
  { label: "Match with real world", score: 3 },
  { label: "User control", score: 3 },
  { label: "Consistency", score: 2 },
  { label: "Error prevention", score: 2 },
  { label: "Recognition over recall", score: 3 },
  { label: "Flexibility", score: 2 },
  { label: "Minimalism", score: 3 },
  { label: "Error recovery", score: 2 },
  { label: "Help", score: 2 },
]

export const auditRows = [
  ["Accessibility", "1 of 4", "Measured: contrast and visible tap size only"],
  ["Platform conformance", "2 of 4", "Seen, against Material guidance"],
  ["Performance", "Not run", "Needs a device and traces"],
  ["Theming", "Not run", "No code or dark-mode captures"],
  ["Adaptivity", "Not run", "Phone portrait only"],
]

export const contrastRows = [
  ["Grey caption on white", "#8D8D8D · 3.3 to 1", "#6B6B6B · about 5.3 to 1"],
  [
    "Green link or price on white",
    "#80A04E · 3.0 to 1",
    "#4F6B2A · about 6.0 to 1",
  ],
  [
    "White on green chip or active tab",
    "3.0 to 1",
    "White on #4F6B2A · about 6.0 to 1",
  ],
  ["“Closed” chip", "1.7 to 1", "White on #6B6B6B · about 5.3 to 1"],
]

export const benchmarkRows = [
  [
    "Reorder",
    "No reorder or favourites seen",
    "Exists, per one user review",
    "Exists, per one user review; may ignore the current store",
    "Not found; monthly pass is the hook",
  ],
  [
    "Bigger orders",
    "Hot or Iced and a note only",
    "Not found on listing",
    "Not found",
    "Mix and Match, minimum-spend vouchers",
  ],
  [
    "Loyalty and wallet",
    "Tier card, no earn line at checkout, wallet with no nudge",
    "Not found on listing",
    "Orders earn points, redeemed in a Rewards Store",
    "Coins redeemed at checkout; wallet pays across the app",
  ],
  [
    "First order",
    "No welcome offer seen; guest path can stop at location",
    "“Buy 1 Free 1 on your first purchase”",
    "Welcome discounts for new users",
    "Free trial of the pass (third party)",
  ],
]

export const nav = [
  { href: "#overview", label: "Overview" },
  { href: "#findings", label: "Findings" },
  { href: "#scores", label: "Scores" },
  { href: "#fixes", label: "Fixes" },
  { href: "#benchmarks", label: "Benchmarks" },
  { href: "#ideas", label: "Ideas" },
  { href: "#limits", label: "Limits" },
]
