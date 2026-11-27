// Generated from qa/TEST-CASES.md and qa/results.json. Edit those, not this file.
export type QaStatus = "Passed" | "Failed" | "Blocked" | "Not Executed"
export type QaCase = {
  id: string
  origin: string
  area: string
  type: string
  technique: string
  tag: string
  title: string
  steps: string
  expected: string
  status: QaStatus
  note: string
  evidence: { name: string; alt: string }[]
}

export const qaCases: QaCase[] = [
  {
    "id": "TC-01",
    "origin": "AC-1",
    "area": "Location",
    "type": "UX",
    "technique": "Equivalence (granted)",
    "tag": "Simulated",
    "title": "allowing location lists stores by distance from the fake position",
    "steps": "1. Open Select Store with location allowed and fake coordinates. 2. Read the list.",
    "expected": "Stores are listed with distances in ascending order",
    "status": "Passed",
    "note": "Stores listed 3.0, 4.2, 5.2, 7.4 km in ascending order.",
    "evidence": [
      {
        "name": "50-guest-select-store",
        "alt": "guest select store"
      }
    ]
  },
  {
    "id": "TC-02",
    "origin": "Flag A4",
    "area": "Location",
    "type": "UX",
    "technique": "Equivalence (denied)",
    "tag": "Real",
    "title": "a guest who denies location can still continue",
    "steps": "1. Revoke location and restart the app. 2. Open the guest entry and tap Don’t allow.",
    "expected": "A way to continue without location is offered",
    "status": "Failed",
    "note": "After Don’t allow the same explainer returns with only Continue.",
    "evidence": [
      {
        "name": "45-after-deny-1",
        "alt": "after deny 1"
      }
    ]
  },
  {
    "id": "TC-03",
    "origin": "Flag A4",
    "area": "Location",
    "type": "UX",
    "technique": "State transition (denied, denied)",
    "tag": "Real",
    "title": "after denying twice the app explains how to continue",
    "steps": "1. Deny location. 2. Tap Continue again.",
    "expected": "A message or an alternative is shown, not only the same screen",
    "status": "Failed",
    "note": "Second Continue opens Android App info with no message in the app.",
    "evidence": [
      {
        "name": "46-after-second-continue",
        "alt": "after second continue"
      }
    ]
  },
  {
    "id": "TC-04",
    "origin": "Strategy",
    "area": "Location",
    "type": "Technical",
    "technique": "State transition (revoked while open)",
    "tag": "Real",
    "title": "revoking location while the app is open does not crash it",
    "steps": "1. Open the store list. 2. Revoke location from system settings and return.",
    "expected": "The app stays open and shows a list or a prompt",
    "status": "Not Executed",
    "note": "Android ends the app process when a permission is revoked, so the case cannot be observed.",
    "evidence": []
  },
  {
    "id": "TC-05",
    "origin": "AC-2",
    "area": "Store picker",
    "type": "UX",
    "technique": "Equivalence (open store)",
    "tag": "Real",
    "title": "selecting an open store opens its menu",
    "steps": "1. Open Select Store. 2. Choose an open store and Select this store.",
    "expected": "The menu opens with that store’s name",
    "status": "Passed",
    "note": "Menu opens for MOA.",
    "evidence": [
      {
        "name": "53-guest-menu-moa",
        "alt": "guest menu moa"
      }
    ]
  },
  {
    "id": "TC-06",
    "origin": "AC-2",
    "area": "Store picker",
    "type": "UX",
    "technique": "Equivalence (closed store)",
    "tag": "Real",
    "title": "a store labelled Closed cannot be chosen without an explanation",
    "steps": "1. Find the store tagged Closed. 2. Tap it.",
    "expected": "It cannot be selected, or a reason is shown",
    "status": "Passed",
    "note": "Tapped the Closed store; the screen tree afterwards listed “Select this store” as not enabled and the store as not selected (that dump was not saved). No reason or opening hours are shown.",
    "evidence": [
      {
        "name": "50-guest-select-store",
        "alt": "guest select store"
      },
      {
        "name": "51-tap-closed-store",
        "alt": "tap closed store"
      }
    ]
  },
  {
    "id": "TC-07",
    "origin": "Flag A11",
    "area": "Store picker",
    "type": "UX",
    "technique": "Error guessing",
    "tag": "Real",
    "title": "the same store shows the same status on Select Store and on the Stores tab",
    "steps": "1. Note the Closed store on Select Store. 2. Open the Stores tab within a minute.",
    "expected": "Both lists show the same status for that store",
    "status": "Failed",
    "note": "Select Store tags Mitsukoshi Closed (11:42 in `83`); the Stores tab at 11:41 shows it with a Pickup chip and no Closed tag (`81`). Same minute, so a time change does not explain it.",
    "evidence": [
      {
        "name": "81-stores-tab",
        "alt": "stores tab"
      },
      {
        "name": "83-switch-store-all",
        "alt": "switch store all"
      }
    ]
  },
  {
    "id": "TC-08",
    "origin": "AC-2",
    "area": "Store picker",
    "type": "UX",
    "technique": "Equivalence (no match)",
    "tag": "Real",
    "title": "searching a store name with no match shows an empty state",
    "steps": "1. Open store search. 2. Type “zzzz”.",
    "expected": "A no-results message appears and the app stays usable",
    "status": "Passed",
    "note": "“No stores found” with an illustration.",
    "evidence": [
      {
        "name": "52-store-search-no-match",
        "alt": "store search no match"
      }
    ]
  },
  {
    "id": "TC-09",
    "origin": "Flag A11",
    "area": "Store picker",
    "type": "UX",
    "technique": "Error guessing",
    "tag": "Real",
    "title": "each store shows its own photo",
    "steps": "1. Open the store list. 2. Compare the photos.",
    "expected": "No two stores show the same image",
    "status": "Failed",
    "note": "Parqal and MOA share one photo on Select Store.",
    "evidence": [
      {
        "name": "50-guest-select-store",
        "alt": "guest select store"
      }
    ]
  },
  {
    "id": "TC-10",
    "origin": "AC-3",
    "area": "Menu",
    "type": "UX",
    "technique": "Equivalence (available item)",
    "tag": "Real",
    "title": "Popular items at an open store show an add button",
    "steps": "1. Open the menu at an open store. 2. Read the Popular row.",
    "expected": "Each orderable item has a visible add control",
    "status": "Passed",
    "note": "All four Popular items show price and add button.",
    "evidence": [
      {
        "name": "53-guest-menu-moa",
        "alt": "guest menu moa"
      }
    ]
  },
  {
    "id": "TC-11",
    "origin": "Flag A6",
    "area": "Menu",
    "type": "UX",
    "technique": "Equivalence (unavailable item)",
    "tag": "Real",
    "title": "an item marked Unavailable shows a reason",
    "steps": "1. Open the menu at the store that shows Unavailable. 2. Read the badge.",
    "expected": "A reason or alternative appears with the badge",
    "status": "Not Executed",
    "note": "Opening Parqal’s menu would clear the basket. The Switch Store sheet does explain: “None of your items are available at this store.”",
    "evidence": [
      {
        "name": "82-switch-store-parqal",
        "alt": "switch store parqal"
      }
    ]
  },
  {
    "id": "TC-12",
    "origin": "Flag A6",
    "area": "Menu",
    "type": "UX",
    "technique": "State transition (store × time)",
    "tag": "Simulated",
    "title": "a store not marked Closed has at least one orderable Popular item",
    "steps": "1. Open each store’s menu. 2. Repeat after changing the time zone.",
    "expected": "Every store not marked Closed shows at least one orderable item",
    "status": "Not Executed",
    "note": "Switch Store shows only the basket’s one item (Salted Cream Latte) as unavailable at Parqal, labelled “No items available”; that does not show every item is unavailable. The time-zone step was not run in this pass.",
    "evidence": [
      {
        "name": "82-switch-store-parqal",
        "alt": "switch store parqal"
      }
    ]
  },
  {
    "id": "TC-13",
    "origin": "AC-3",
    "area": "Menu",
    "type": "UX",
    "technique": "Equivalence (each category)",
    "tag": "Real",
    "title": "every category tab opens a list or an empty message",
    "steps": "1. Open Menu. 2. Tap each category tab in turn.",
    "expected": "No category is blank without a message",
    "status": "Passed",
    "note": "Eight of ten category tabs were opened and each shows a list (Popular, Matcha, Coffee, Tea, Lattes, Sweets, Specials, GRAB N GO). Tea Wares and Merchandise tabs exist and were not opened. Three tabs are off-screen until the strip is swiped.",
    "evidence": [
      {
        "name": "54-menu-grab-n-go",
        "alt": "menu grab n go"
      }
    ]
  },
  {
    "id": "TC-14",
    "origin": "AC-4",
    "area": "Basket",
    "type": "UX",
    "technique": "Equivalence (valid add)",
    "tag": "Real",
    "title": "adding one drink updates the basket mark and the Total bar",
    "steps": "1. Open a drink. 2. Add to Basket.",
    "expected": "The basket shows one item and the Total bar shows ₱195",
    "status": "Passed",
    "note": "Signed in: count badge on the card, red dot on the basket, Total bar ₱195.0.",
    "evidence": [
      {
        "name": "60-signed-in-after-add",
        "alt": "signed in after add"
      }
    ]
  },
  {
    "id": "TC-15",
    "origin": "AC-4",
    "area": "Basket",
    "type": "UX",
    "technique": "Boundary (quantity 1 to 0)",
    "tag": "Real",
    "title": "tapping minus at quantity 1 asks before removing",
    "steps": "1. Open checkout with one item. 2. Tap minus.",
    "expected": "A confirmation with Confirm and Cancel appears",
    "status": "Passed",
    "note": "Minus at quantity 1 opens “Remove this item from your basket?” with Confirm and Cancel.",
    "evidence": [
      {
        "name": "65-minus-at-1",
        "alt": "minus at 1"
      }
    ]
  },
  {
    "id": "TC-16",
    "origin": "AC-4",
    "area": "Basket",
    "type": "UX",
    "technique": "Boundary (quantity 1 to 0)",
    "tag": "Real",
    "title": "Cancel in the remove dialog keeps the item",
    "steps": "1. Tap minus at quantity 1. 2. Tap Cancel.",
    "expected": "The item remains at quantity 1",
    "status": "Passed",
    "note": "After Cancel the screen tree showed checkout with “1 Item(s)” and the item at quantity 1. The dialog itself is `65`; the after-Cancel state was not saved as an image.",
    "evidence": [
      {
        "name": "65-minus-at-1",
        "alt": "minus at 1"
      }
    ]
  },
  {
    "id": "TC-17",
    "origin": "AC-4",
    "area": "Basket",
    "type": "UX",
    "technique": "Boundary (high quantity)",
    "tag": "Real",
    "title": "a high quantity keeps the total equal to quantity × price or stops with a message",
    "steps": "1. Raise one drink to 10. 2. Read the total.",
    "expected": "Total is ₱195 × 10 (written by the app as ₱1950), or a limit message shows",
    "status": "Passed",
    "note": "Quantity 115 was accepted with no limit message, so no limit was reached. Totals matched quantity × ₱195 at 10 (₱1950) and 50 (₱9750), read from the screen tree, not saved as images. The app writes ₱1950, not ₱1,950.",
    "evidence": [
      {
        "name": "55-guest-tap-add",
        "alt": "guest tap add"
      },
      {
        "name": "57-qty-max",
        "alt": "qty max"
      }
    ]
  },
  {
    "id": "TC-18",
    "origin": "Flag A10",
    "area": "Basket",
    "type": "UX",
    "technique": "Error guessing (format)",
    "tag": "Real",
    "title": "the price format is the same on the card, the Total bar and checkout",
    "steps": "1. Add one drink. 2. Read the three places.",
    "expected": "Same format everywhere",
    "status": "Failed",
    "note": "₱195 on the card and checkout, ₱195.0 on the Total bar.",
    "evidence": [
      {
        "name": "60-signed-in-after-add",
        "alt": "signed in after add"
      },
      {
        "name": "61-checkout",
        "alt": "checkout"
      }
    ]
  },
  {
    "id": "TC-19",
    "origin": "AC-5",
    "area": "Checkout",
    "type": "UX",
    "technique": "Equivalence (valid basket)",
    "tag": "Real",
    "title": "checkout shows store, pickup time, item, vouchers and payment",
    "steps": "1. Open checkout with one drink. 2. Read the screen.",
    "expected": "All five rows are present",
    "status": "Passed",
    "note": "Store, time, item, vouchers and payment are present; a Summary (Subtotal, Discounts) sits below the fold.",
    "evidence": [
      {
        "name": "61-checkout",
        "alt": "checkout"
      },
      {
        "name": "67-checkout-summary",
        "alt": "checkout summary"
      }
    ]
  },
  {
    "id": "TC-20",
    "origin": "AC-5",
    "area": "Checkout",
    "type": "UX",
    "technique": "State (no payment chosen)",
    "tag": "Real",
    "title": "Place Order is not usable before a payment method is chosen",
    "steps": "1. Open checkout. 2. Do not choose payment.",
    "expected": "The button is disabled (not tapped)",
    "status": "Passed",
    "note": "Place Order looks greyed and the screen tree listed it as not enabled at the time (that dump was not saved). Not tapped.",
    "evidence": [
      {
        "name": "61-checkout",
        "alt": "checkout"
      }
    ]
  },
  {
    "id": "TC-21",
    "origin": "Strategy",
    "area": "Checkout",
    "type": "UX",
    "technique": "Component state (disabled)",
    "tag": "Real",
    "title": "the screen says what is missing when Place Order is disabled",
    "steps": "1. Open checkout without payment. 2. Read the screen.",
    "expected": "A message or marked row says to choose payment",
    "status": "Failed",
    "note": "No message or marked row says a payment method is needed.",
    "evidence": [
      {
        "name": "61-checkout",
        "alt": "checkout"
      }
    ]
  },
  {
    "id": "TC-22",
    "origin": "AC-5",
    "area": "Checkout",
    "type": "UX",
    "technique": "Equivalence (time options)",
    "tag": "Real",
    "title": "the pickup time row opens a list of options",
    "steps": "1. Tap the time row. 2. Read the options.",
    "expected": "Options or ASAP only are shown, and it can be closed",
    "status": "Passed",
    "note": "The time row opens a list of ASAP plus time windows (for example 04:45 PM to 05:00 PM) and can be dismissed. The windows have gaps and start hours after the device clock (11:22), and the order time reads 08:25 AM; the time zone was not verified.",
    "evidence": [
      {
        "name": "64-time-sheet",
        "alt": "time sheet"
      }
    ]
  },
  {
    "id": "TC-23",
    "origin": "AC-5",
    "area": "Checkout",
    "type": "UX",
    "technique": "Equivalence (empty vs filled)",
    "tag": "Real",
    "title": "the Vouchers row opens a list or an empty message",
    "steps": "1. Tap Vouchers. 2. Read the screen.",
    "expected": "A voucher list or empty state appears; none is applied",
    "status": "Passed",
    "note": "Vouchers opens “No vouchers available” with Apply Voucher and Cancel; nothing applied.",
    "evidence": [
      {
        "name": "62-vouchers",
        "alt": "vouchers"
      }
    ]
  },
  {
    "id": "TC-24",
    "origin": "AC-6",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Equivalence (valid order)",
    "tag": "Real",
    "title": "checkout shows the leaves this order will earn",
    "steps": "1. Open checkout with ₱195. 2. Read the screen.",
    "expected": "An “earn N leaves” line is visible",
    "status": "Failed",
    "note": "No “earn” or leaves line anywhere on checkout, including the Summary.",
    "evidence": [
      {
        "name": "61-checkout",
        "alt": "checkout"
      },
      {
        "name": "67-checkout-summary",
        "alt": "checkout summary"
      }
    ]
  },
  {
    "id": "TC-25",
    "origin": "Flag A15",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Boundary (₱195 is 3.9 times ₱50)",
    "tag": "Real",
    "title": "a completed ₱195 wallet order credits 3 leaves",
    "steps": "1. Collect a new ₱195 wallet order (designer). 2. Open the loyalty card.",
    "expected": "The card shows 3 more leaves",
    "status": "Blocked",
    "note": "Needs a collected wallet order. The only order, #2589 (1x Matcha Latte, Iced, ₱280, Wallet, 08:25 AM), is still Preparing; it was not placed by the auditor (who placed it is not recorded). If collected, ₱280 would earn 5 leaves at 1 per ₱50 rounded down. The FAQ says leaves are added automatically with every purchase.",
    "evidence": [
      {
        "name": "73-active-order-detail",
        "alt": "active order detail"
      }
    ]
  },
  {
    "id": "TC-26",
    "origin": "AC-7",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Equivalence (valid card)",
    "tag": "Real",
    "title": "the loyalty card shows the leaves and the tier name",
    "steps": "1. Open Loyalty Program. 2. Read the card.",
    "expected": "A number and a tier name are shown",
    "status": "Passed",
    "note": "Card shows 0 leaves and the tier name Matcha Baby.",
    "evidence": [
      {
        "name": "74-loyalty-program",
        "alt": "loyalty program"
      }
    ]
  },
  {
    "id": "TC-27",
    "origin": "Flag A13",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Boundary (0 vs 91)",
    "tag": "Real",
    "title": "“leaves away” equals the next tier’s start minus the current leaves",
    "steps": "1. Read the card’s leaves. 2. Read the distance and the tier table.",
    "expected": "Distance equals 91 minus current leaves",
    "status": "Failed",
    "note": "Card says 10 leaves away from Matcha Madeleine at 0 leaves; the rules start it at 91.",
    "evidence": [
      {
        "name": "74-loyalty-program",
        "alt": "loyalty program"
      },
      {
        "name": "75-how-it-works",
        "alt": "how it works"
      }
    ]
  },
  {
    "id": "TC-28",
    "origin": "AC-7",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Boundary (90/91, 200/201, 340/341)",
    "tag": "Real",
    "title": "the tier ranges join without a gap or an overlap",
    "steps": "1. Open How It Works. 2. Read the four ranges.",
    "expected": "Each range starts one above the previous end",
    "status": "Passed",
    "note": "Ranges are 0 to 90, 91 to 200, 201 to 340, 341 to 500+ with no gap or overlap.",
    "evidence": [
      {
        "name": "75-how-it-works",
        "alt": "how it works"
      }
    ]
  },
  {
    "id": "TC-29",
    "origin": "AC-7",
    "area": "Loyalty",
    "type": "UX",
    "technique": "Equivalence (zero vs partial)",
    "tag": "Real",
    "title": "the progress bar fills in proportion to the leaves",
    "steps": "1. Read the card at the current leaves. 2. Compare the bar to the ratio.",
    "expected": "Fill matches leaves ÷ next tier start",
    "status": "Blocked",
    "note": "At 0 leaves the expected fill is empty, so the light bar in `74` can be an empty track. Needs a non-zero leaf count.",
    "evidence": [
      {
        "name": "74-loyalty-program",
        "alt": "loyalty program"
      }
    ]
  },
  {
    "id": "TC-30",
    "origin": "AC-8",
    "area": "Wallet",
    "type": "UX",
    "technique": "Equivalence (valid history)",
    "tag": "Real",
    "title": "the wallet history adds up to the balance",
    "steps": "1. Open My Wallet. 2. Add the history entries.",
    "expected": "The sum equals the shown balance",
    "status": "Passed",
    "note": "+₱200, +₱300 and −₱280 add up to the ₱220.00 balance (history read from the screen; wallet screens show the holder’s name, so no capture is kept).",
    "evidence": [
      {
        "name": "63-payment-chooser",
        "alt": "payment chooser"
      }
    ]
  },
  {
    "id": "TC-31",
    "origin": "Flag A10",
    "area": "Wallet",
    "type": "UX",
    "technique": "Error guessing (format)",
    "tag": "Real",
    "title": "amounts use one format in the balance and the history",
    "steps": "1. Open My Wallet. 2. Compare formats.",
    "expected": "Same thousands separator and decimals",
    "status": "Failed",
    "note": "Balance ₱220.00 (two decimals) and ₱220.00 in the payment chooser, while history entries (+₱300, −₱280) and the maximum (₱20,000) have none. History not kept as an image.",
    "evidence": [
      {
        "name": "63-payment-chooser",
        "alt": "payment chooser"
      }
    ]
  },
  {
    "id": "TC-32",
    "origin": "AC-9",
    "area": "Orders",
    "type": "UX",
    "technique": "State transition (tracker)",
    "tag": "Real",
    "title": "an active order shows its tracker step",
    "steps": "1. Open Orders, Active. 2. Open the order.",
    "expected": "One of Preparing, Ready for pickup or Collected is marked",
    "status": "Passed",
    "note": "Order #2589 shows the tracker with Preparing marked.",
    "evidence": [
      {
        "name": "73-active-order-detail",
        "alt": "active order detail"
      }
    ]
  },
  {
    "id": "TC-33",
    "origin": "AC-9",
    "area": "Orders",
    "type": "UX",
    "technique": "State transition (active to completed)",
    "tag": "Real",
    "title": "a completed order appears under Completed and not under Active",
    "steps": "1. Open Active. 2. Open Completed.",
    "expected": "The order is listed once, in Completed",
    "status": "Blocked",
    "note": "No completed order exists on this account yet; Completed shows “Once you complete an order, you’ll see it here.”",
    "evidence": []
  },
  {
    "id": "TC-34",
    "origin": "Flag A3",
    "area": "Orders",
    "type": "UX",
    "technique": "Equivalence (empty)",
    "tag": "Real",
    "title": "the empty Orders screen offers a next action",
    "steps": "1. Use an account with no orders. 2. Open Orders.",
    "expected": "A button or link to order is shown",
    "status": "Blocked",
    "note": "The account has an active order, so the empty Active tab cannot be shown. The empty Completed tab has text and no action.",
    "evidence": []
  },
  {
    "id": "TC-35",
    "origin": "Flag A14",
    "area": "Orders",
    "type": "UX",
    "technique": "Error guessing (stale label)",
    "tag": "Real",
    "title": "a ready order shows a ready time and a button named for what it does",
    "steps": "1. Open a ready order. 2. Read the time and the button.",
    "expected": "The estimate is replaced by a time, and the label is clear",
    "status": "Blocked",
    "note": "The order is not Ready yet. While Preparing, “Pick Up Order #2589” is greyed and the time reads ASAP (15 - 30 mins).",
    "evidence": [
      {
        "name": "73-active-order-detail",
        "alt": "active order detail"
      }
    ]
  },
  {
    "id": "TC-36",
    "origin": "AC-10",
    "area": "Navigation",
    "type": "UX",
    "technique": "Equivalence (each tab)",
    "tag": "Real",
    "title": "each bottom-bar tab opens its screen and shows as selected",
    "steps": "1. Tap each tab in turn. 2. Read the highlight.",
    "expected": "Five tabs open five screens, one selected at a time",
    "status": "Passed",
    "note": "All five bottom tabs were opened and each showed its own screen; two selected states are kept as images.",
    "evidence": [
      {
        "name": "60-signed-in-after-add",
        "alt": "signed in after add"
      },
      {
        "name": "69-orders-tab",
        "alt": "orders tab"
      }
    ]
  },
  {
    "id": "TC-37",
    "origin": "Flag A9",
    "area": "Navigation",
    "type": "UX",
    "technique": "State transition (on-screen back)",
    "tag": "Real",
    "title": "the on-screen back arrow from the basket returns to where it was opened",
    "steps": "1. Open the basket from Orders. 2. Tap the back arrow.",
    "expected": "Orders is shown",
    "status": "Passed",
    "note": "The on-screen back arrow from the basket returns to Orders.",
    "evidence": [
      {
        "name": "72-after-arrow-back",
        "alt": "after arrow back"
      }
    ]
  },
  {
    "id": "TC-38",
    "origin": "Flag A9",
    "area": "Navigation",
    "type": "UX",
    "technique": "State transition (system back)",
    "tag": "Real",
    "title": "the system Back key from the basket returns to where it was opened",
    "steps": "1. Open the basket from Orders. 2. Press system Back, twice in separate tries.",
    "expected": "Orders is shown both times",
    "status": "Failed",
    "note": "System Back from the basket (opened from Orders) lands on Home, seen once with images. System Back from Loyalty Program (opened from Account) also landed on Home, seen once, no image.",
    "evidence": [
      {
        "name": "70-basket-from-orders",
        "alt": "basket from orders"
      },
      {
        "name": "71-after-system-back-home",
        "alt": "after system back home"
      }
    ]
  },
  {
    "id": "TC-39",
    "origin": "Strategy",
    "area": "Navigation",
    "type": "UX",
    "technique": "State transition (background and return)",
    "tag": "Real",
    "title": "reopening from the background returns to the same screen",
    "steps": "1. Open checkout. 2. Press Home, then reopen the app.",
    "expected": "Checkout is shown",
    "status": "Passed",
    "note": "Home key then reopening returns to Checkout.",
    "evidence": []
  },
  {
    "id": "TC-40",
    "origin": "AC-11",
    "area": "Notifications",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "the bell opens the Notifications screen",
    "steps": "1. Tap the bell on Home. 2. Read the screen.",
    "expected": "Notifications opens",
    "status": "Passed",
    "note": "The bell opens Notifications.",
    "evidence": [
      {
        "name": "76-notifications",
        "alt": "notifications"
      }
    ]
  },
  {
    "id": "TC-41",
    "origin": "Flag A8",
    "area": "Notifications",
    "type": "UX",
    "technique": "Equivalence (empty)",
    "tag": "Real",
    "title": "an empty Notifications screen says what notifications are for",
    "steps": "1. Open Notifications with none. 2. Read the screen.",
    "expected": "A line explains the value or offers to turn them on",
    "status": "Failed",
    "note": "The Notifications screen is blank (only a greyed Mark all as read), also after 8 seconds. It may be a loading failure rather than an empty state; the bell showed a red dot minutes later (`81`).",
    "evidence": [
      {
        "name": "76-notifications",
        "alt": "notifications"
      },
      {
        "name": "77-notifications-after-wait",
        "alt": "notifications after wait"
      },
      {
        "name": "81-stores-tab",
        "alt": "stores tab"
      }
    ]
  },
  {
    "id": "TC-42",
    "origin": "AC-12",
    "area": "Account",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "Payment Methods lists saved methods or an empty state",
    "steps": "1. Account, Payment Methods. 2. Read the screen.",
    "expected": "A list or empty message appears; no card is added",
    "status": "Passed",
    "note": "Payment Methods shows “No saved cards yet”; nothing added.",
    "evidence": []
  },
  {
    "id": "TC-43",
    "origin": "AC-12",
    "area": "Account",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "FAQ opens a list of questions",
    "steps": "1. Account, FAQ. 2. Read the screen.",
    "expected": "Questions are listed",
    "status": "Passed",
    "note": "FAQ lists questions; answers state 1 leaf per ₱50, leaves added automatically, 12-month expiry.",
    "evidence": []
  },
  {
    "id": "TC-44",
    "origin": "AC-12",
    "area": "Account",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "Contact Support shows a way to reach support",
    "steps": "1. Account, Contact Support. 2. Read the screen.",
    "expected": "A contact route is shown; nothing is sent",
    "status": "Passed",
    "note": "Contact Support says to send an email; nothing sent.",
    "evidence": []
  },
  {
    "id": "TC-45",
    "origin": "AC-12",
    "area": "Account",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "Settings opens with options",
    "steps": "1. Account, Settings. 2. Read the screen.",
    "expected": "Options are listed; none is changed",
    "status": "Passed",
    "note": "Settings shows notification preferences (Order Updates, Promotions); none changed.",
    "evidence": []
  },
  {
    "id": "TC-46",
    "origin": "AC-12",
    "area": "Account",
    "type": "UX",
    "technique": "Equivalence (valid)",
    "tag": "Real",
    "title": "About shows the app version",
    "steps": "1. Account, About. 2. Read the screen.",
    "expected": "A version number is shown",
    "status": "Passed",
    "note": "About shows Version 1.7.47 (Build 01).",
    "evidence": []
  },
  {
    "id": "TC-47",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Boundary (48 dp)",
    "tag": "Real",
    "title": "the stepper, the add button and the header icons are at least 48 dp",
    "steps": "1. Dump the screen bounds. 2. Convert to dp.",
    "expected": "Each control measures 48 dp or more",
    "status": "Failed",
    "note": "Element bounds from the screen tree at 420 dpi, not proven hit areas: add buttons 24 dp, quantity buttons 24 dp, header basket and bell 32 dp, back arrow 24 dp, Edit 34 x 25 dp, Add Items 66 x 17 dp. Bottom bar 82 dp passes.",
    "evidence": []
  },
  {
    "id": "TC-48",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Boundary (4.5 to 1)",
    "tag": "Real",
    "title": "caption and link text reaches 4.5 to 1 contrast",
    "steps": "1. Capture each screen. 2. Sample text and background.",
    "expected": "Each pair is 4.5 to 1 or more",
    "status": "Failed",
    "note": "Five pairs sampled from `61` (values in `measurements-contrast.txt`): grey caption, Hot and placeholder 3.32 to 1; green links 2.98 to 1. A sixth pair, the disabled button at 2.71 to 1, is exempt from WCAG and not counted.",
    "evidence": [
      {
        "name": "61-checkout",
        "alt": "checkout"
      }
    ]
  },
  {
    "id": "TC-49",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Equivalence (200% font)",
    "tag": "Simulated",
    "title": "checkout stays usable at 200% font size",
    "steps": "1. Set font scale to 2.0. 2. Open checkout.",
    "expected": "The primary button is visible and no text is cut off",
    "status": "Failed",
    "note": "At 200% the item name is cut off (“Salted Cream L…”) and Place Order stays visible. The address is already cut off at 100% (`61`), so that is not new.",
    "evidence": [
      {
        "name": "78-checkout-font-1x",
        "alt": "checkout font 1x"
      },
      {
        "name": "79-checkout-font-2x",
        "alt": "checkout font 2x"
      }
    ]
  },
  {
    "id": "TC-50",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Error guessing (labels)",
    "tag": "Real",
    "title": "icon-only controls have accessibility labels",
    "steps": "1. Dump the screen tree. 2. Read basket, bell and steppers.",
    "expected": "Each has a non-empty label",
    "status": "Failed",
    "note": "Header basket and bell, the add buttons, the quantity buttons and the back arrow have empty labels in the screen tree.",
    "evidence": []
  },
  {
    "id": "TC-51",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Boundary (5 seconds)",
    "tag": "Real",
    "title": "the menu settles within 5 seconds on first open",
    "steps": "1. Force-stop and open Menu. 2. Time until items and badges stop changing.",
    "expected": "Settled in 5 seconds or less",
    "status": "Not Executed",
    "note": "Emulator timing is not representative. Recorded cold start 5.9 to 6.0 s (am start -W, 3 runs).",
    "evidence": []
  },
  {
    "id": "TC-52",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "State transition (reload)",
    "tag": "Real",
    "title": "force-stopping and reopening keeps the signed-in session",
    "steps": "1. Force-stop the app. 2. Reopen it.",
    "expected": "The account stays signed in",
    "status": "Passed",
    "note": "After force-stop and reopen the account is still signed in.",
    "evidence": []
  },
  {
    "id": "TC-53",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Platform (landscape)",
    "tag": "Simulated",
    "title": "rotating to landscape keeps the checkout usable",
    "steps": "1. Rotate the emulator. 2. Open checkout.",
    "expected": "The primary button is reachable",
    "status": "Passed",
    "note": "In landscape Place Order is visible (disabled) but only one content row fits; the item and payment rows need scrolling.",
    "evidence": [
      {
        "name": "80-checkout-landscape",
        "alt": "checkout landscape"
      }
    ]
  },
  {
    "id": "TC-54",
    "origin": "Strategy",
    "area": "Technical",
    "type": "Technical",
    "technique": "Error guessing (crash)",
    "tag": "Real",
    "title": "the app does not crash during the whole walk",
    "steps": "1. Run the cases. 2. Read the device log for fatal exceptions.",
    "expected": "No fatal exception from the app",
    "status": "Passed",
    "note": "No fatal exception from the app in the device log. One crash seen was the test tool timing out, not the app.",
    "evidence": []
  }
]
