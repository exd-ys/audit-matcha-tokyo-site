export const qaNav = [
  { href: "#summary", label: "Summary" },
  { href: "#criteria", label: "Criteria" },
  { href: "#cases", label: "Test cases" },
  { href: "#retests", label: "Re-tests" },
  { href: "#coverage", label: "Coverage" },
  { href: "#limits", label: "Limits" },
]

export const retests = [
  {
    finding: "A4 · Guest who denies location is stopped",
    cases: "TC-02, TC-03",
    result: "Reproduced",
    note: "From a clean install, Don’t allow returns the same screen; a second Continue opens Android settings with no message. Now seen twice.",
  },
  {
    finding: "A9 · System Back lands on Home",
    cases: "TC-37, TC-38",
    result: "Narrowed",
    note: "Only the system Back key does it. The on-screen arrow returns to Orders. Seen from the basket (images) and from Loyalty Program (no image).",
  },
  {
    finding: "A11 · Two store lists disagree; shared photo",
    cases: "TC-07, TC-09",
    result: "Reproduced",
    note: "Mitsukoshi is Closed on Select Store and has no Closed tag on the Stores tab in the same minute. Parqal and MOA share a photo.",
  },
  {
    finding: "A13 · Card says 10 leaves away, rules say 91",
    cases: "TC-27",
    result: "Reproduced",
    note: "Still “10 matcha leaves away” at 0 leaves. Tier ranges themselves join cleanly (TC-28).",
  },
  {
    finding: "A2 · No leaves earned shown at checkout",
    cases: "TC-24",
    result: "Reproduced",
    note: "No earn line anywhere on checkout, including the Summary below the fold.",
  },
  {
    finding: "A6 · Open-looking store with nothing orderable",
    cases: "TC-11, TC-12",
    result: "Narrowed",
    note: "Switch Store does explain it, with “No items available” and “None of your items are available at this store. Switching will clear your basket.” The menu screen itself was not re-checked, because it would clear the basket.",
  },
  {
    finding: "A15 · Completed wallet order earned no leaves",
    cases: "TC-25",
    result: "Could not re-test",
    note: "No collected order yet. The FAQ says leaves are added automatically with every purchase, so the expectation stands.",
  },
  {
    finding: "A14 · “Pick Up Order” label and ASAP time",
    cases: "TC-35",
    result: "Could not re-test",
    note: "While the order is Preparing, the button is greyed and the time reads ASAP (15 - 30 mins).",
  },
  {
    finding: "A1 · Wallet at ₱0.00 with no hint",
    cases: "none",
    result: "Could not re-test",
    note: "The wallet now holds ₱220.00, which covers ₱195, so the low-balance state cannot be reached without moving money.",
  },
  {
    finding: "A10 · Money written several ways",
    cases: "TC-18, TC-31",
    result: "Reproduced",
    note: "₱195 on the card, ₱195.0 on the Total bar; ₱220.00 balance beside +₱300 and ₱20,000.",
  },
]

export const newlySeen = [
  {
    title: "Leaves expire after 12 months, and the card never says so",
    body: "The FAQ states that leaves are valid for 12 months from the first earning transaction. The loyalty card and the rules screen don’t mention it.",
  },
  {
    title: "Guests can browse everything but are stopped at Add to Basket",
    body: "Add to Basket shows “Requires Authentication. Please log in to add items to your basket.” with Log in and Sign up. The menu, prices and customising are all visible first.",
  },
  {
    title: "Switch Store checks the basket against each store (a good pattern)",
    body: "Each store card says “All items available” or “No items available”, and the sheet warns that switching clears the basket.",
  },
  {
    title: "The Notifications screen was blank",
    body: "No message and a greyed Mark all as read. It may be a load failure; the first pass showed “No Notifications yet”.",
  },
  {
    title: "The active order’s thumbnail is a grey block on the Orders card",
    body: "The order detail screen shows the item photo; the Orders list card shows only a grey placeholder.",
  },
  {
    title: "Correction to the first pass: checkout does have a price Summary",
    body: "Subtotal and Discounts sit below the fold of checkout. The first pass said there was no breakdown.",
  },
]

export const notTestable = [
  "When leaves are credited and how amounts round (orders under ₱50, ₱49, ₱50, ₱99) need new paid orders. Backend.",
  "The wallet maximum (₱20,000), a balance too low to pay, and a top-up amount need Top up, which is never tapped. Backend and money.",
  "What “Pick Up Order” does. It was not tapped.",
  "A real payment, a failed payment or a duplicate order. No payment was made.",
  "Store opening hours and why a store has no items. Server data. Backend.",
  "Notifications being sent. Needs a trigger. Backend.",
  "Delivery. Marked Coming Soon.",
  "Other roles or accounts. One test account only.",
]

export const traceability = [
  ["AC-1", "Location is used to show nearby stores", "TC-01", "TC-02, TC-03", "TC-04", "stated"],
  ["AC-2", "Stores are listed; closed stores are marked", "TC-05", "TC-06, TC-07", "TC-08, TC-09", "stated"],
  ["AC-3", "Items show “Unavailable” when not orderable", "TC-10", "TC-11, TC-12", "TC-13", "stated"],
  ["AC-4", "Basket and totals follow the items", "TC-14", "TC-15, TC-16", "TC-17, TC-18", "auditor"],
  ["AC-5", "Checkout lists pickup, items, vouchers, payment", "TC-19", "TC-20, TC-21", "TC-22, TC-23", "auditor"],
  ["AC-6", "Earn 1 leaf per ₱50", "TC-24", "TC-25", "gap", "stated"],
  ["AC-7", "Tier ranges and “leaves away”", "TC-26", "TC-27", "TC-28, TC-29", "stated"],
  ["AC-8", "Wallet shows a balance and a history", "TC-30", "gap", "TC-31", "auditor"],
  ["AC-9", "Orders follow Preparing, Ready, Collected", "TC-32", "TC-33", "TC-34, TC-35", "stated"],
  ["AC-10", "Five tabs; Back returns to the previous screen", "TC-36", "TC-37, TC-38", "TC-39", "auditor (Back)"],
  ["AC-11", "A Notifications screen exists", "TC-40", "gap", "TC-41", "auditor"],
  ["AC-12", "FAQ, Support, Settings, About, Payment Methods exist", "TC-42 to TC-46", "gap", "gap", "auditor"],
]

export const criteria: {
  id: string
  source: "stated" | "auditor"
  given: string
  when: string
  then: string
  where: string
}[] = [
  {"id": "AC-1", "source": "stated", "given": "the person has allowed location access", "when": "they open Select Store", "then": "stores are listed by distance from their position and each store’s menu can be chosen", "where": "Location screen: “Enabling Location Services allows us to… Show nearby stores and the products available on their menus.”"},
  {"id": "AC-2", "source": "stated", "given": "a store is closed", "when": "the person looks at Select Store", "then": "the store shows a Closed tag and “Select this store” stays disabled", "where": "Select Store shows distances, a Closed chip, and a disabled “Select this store”."},
  {"id": "AC-3", "source": "stated", "given": "a drink cannot be ordered at the chosen store", "when": "the person views the menu", "then": "the drink is marked Unavailable and cannot be added", "where": "Menu badge “Unavailable” on a card."},
  {"id": "AC-4", "source": "auditor", "given": "the person has added a drink to the basket", "when": "they open the basket or checkout", "then": "the item is listed and the total equals quantity × price", "where": "Auditor’s expectation of ordinary basket behaviour; the app states no rule."},
  {"id": "AC-5", "source": "auditor", "given": "the basket holds one item", "when": "the person opens checkout", "then": "it shows the pickup store and time, the item, vouchers and payment, and Place Order is enabled only after a payment method is chosen", "where": "Describes what the checkout screen shows; not a written rule."},
  {"id": "AC-6", "source": "stated", "given": "an order of ₱50 or more is completed", "when": "the order is credited", "then": "one matcha leaf is added for every ₱50 spent, on any product", "where": "Loyalty Program › How It Works: “Earn one (1) matcha leaf for every ₱50 spent on any product”; FAQ: leaves are “automatically added to your account with every purchase”."},
  {"id": "AC-7", "source": "stated", "given": "the person has a number of leaves", "when": "they open Loyalty Program", "then": "their tier matches the ranges 0–90, 91–200, 201–340 and 341–500+, and the card says how many leaves are left to the next tier", "where": "Loyalty Program › How It Works lists the ranges; the card reads “You are N matcha leaves away from the next tier.”"},
  {"id": "AC-8", "source": "auditor", "given": "the person opens My Wallet", "when": "the history lists top-ups and payments", "then": "they add up to the balance and the balance does not exceed ₱20,000", "where": "“Max Balance: ₱20,000” is on the card; the history rule is the auditor’s expectation."},
  {"id": "AC-9", "source": "stated", "given": "an order has been placed", "when": "it is prepared and collected", "then": "the tracker shows Preparing, then Ready for pickup, then Collected, and the order then appears under Completed", "where": "Order tracker labels; Orders has Active and Completed tabs."},
  {"id": "AC-10", "source": "auditor", "given": "the person opened a screen from another screen", "when": "they press the Back key or the on-screen back arrow", "then": "they return to the screen they came from, and the five bottom tabs each open their own screen", "where": "Tabs are visible; the Back behaviour is an Android norm, not stated by the app."},
  {"id": "AC-11", "source": "auditor", "given": "the person has no notifications", "when": "they open Notifications", "then": "the screen says it is empty and what notifications are for", "where": "The bell opens Notifications; Settings lists Order Updates and Promotions."},
  {"id": "AC-12", "source": "auditor", "given": "the person is signed in", "when": "they open Account", "then": "FAQ, Contact Support, Settings, About and Payment Methods each open", "where": "Account menu entries; no written rule."},
]

const ranges: [number, number, string][] = [
  [1, 4, "AC-1"], [5, 9, "AC-2"], [10, 13, "AC-3"], [14, 18, "AC-4"],
  [19, 23, "AC-5"], [24, 25, "AC-6"], [26, 29, "AC-7"], [30, 31, "AC-8"],
  [32, 35, "AC-9"], [36, 39, "AC-10"], [40, 41, "AC-11"], [42, 46, "AC-12"],
]

/** The acceptance criterion a case belongs to, as text. Strategy cases TC-47 to TC-54 have none. */
export function criterionFor(caseId: string): string {
  const n = Number(caseId.replace("TC-", ""))
  const hit = ranges.find(([lo, hi]) => n >= lo && n <= hi)
  if (!hit) return "None. This is a technique-driven or technical check (origin: Strategy)."
  const c = criteria.find((x) => x.id === hit[2])!
  return `${c.id}: Given ${c.given}, when ${c.when}, then ${c.then}.`
}
