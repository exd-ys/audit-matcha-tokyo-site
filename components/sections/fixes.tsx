import { Before, Fig, FixSection, Tags } from "@/components/site/fix"
import { List, P, Small } from "@/components/site/type"
import {
  CheckoutAfter,
  CheckoutTargets,
  Collected,
  LocationAfter,
  LoyaltyAfter,
  NotificationsAfter,
  OrdersEmptyAfter,
  StoreCantServe,
  WalletLow,
} from "@/components/phone/screens"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { contrastRows } from "@/lib/data"

export function Fixes() {
  return (
    <>
      <div id="fixes" />

      <FixSection
        id="fix1"
        title="Show what an order earns."
        text={
          <>
            <Tags ids={["A2", "A1", "A15"]} goal="Loyalty and wallet use" />
            <P>
              Checkout lists store, time, item, vouchers and payment, then a grey Place Order.
              Nothing says how many leaves the order earns. When the wallet is picked, a low
              balance isn’t mentioned either.
            </P>
            <List className="mt-4">
              <li>
                An “Earn 3 leaves” line above Place Order, with when they arrive. 3 assumes the app
                rounds down; it doesn’t say.
              </li>
              <li>Mark a wallet that can’t cover the total, say why, and offer Top up in place.</li>
              <li>Show the same leaves on the order screen once credited.</li>
            </List>
            <Small className="mt-4">
              Open question: a completed ₱195 wallet order still showed 0 leaves after 37 minutes.
              Confirm whether wallet orders earn before building the line.
            </Small>
          </>
        }
      >
        <Before name="27-checkout" alt="Checkout with no leaves line" />
        <Fig cap="After" tag="Proposal">
          <CheckoutAfter />
        </Fig>
        <Fig cap="After · wallet low" tag="Proposal">
          <WalletLow />
        </Fig>
      </FixSection>

      <FixSection
        id="fix2"
        alt
        title="Give every empty screen a next step."
        text={
          <>
            <Tags ids={["A3", "A8"]} goal="First orders" />
            <P>
              The Basket empty state has a Browse Menu button. Orders says “Your orders will show
              up here.” and stops. Notifications offers Refresh and a disabled Mark all as read,
              with no word on what notifications are for, although they were declined at first
              launch.
            </P>
            <List className="mt-4">
              <li>One pattern for all three: a line of reason, then one button.</li>
              <li>Orders points to the menu and says what the first order earns.</li>
              <li>Notifications explains the value and offers to turn them on.</li>
            </List>
          </>
        }
      >
        <Before name="21-notifications-empty" alt="Empty notifications screen" />
        <Fig cap="After · Orders" tag="Proposal">
          <OrdersEmptyAfter />
        </Fig>
        <Fig cap="After · Notifications" tag="Proposal">
          <NotificationsAfter />
        </Fig>
      </FixSection>

      <FixSection
        id="fix3"
        title="Make the loyalty card tell the truth."
        text={
          <>
            <Tags ids={["A13", "A15"]} goal="Loyalty and wallet use" />
            <P>
              The card shows 0 leaves and “10 matcha leaves away from Matcha Madeleine.” The rules
              list Matcha Baby as 0 to 90 and Matcha Madeleine from 91, so the distance is 91. The
              progress bar is one light colour from end to end, so it shows no progress.
            </P>
            <List className="mt-4">
              <li>Draw the distance from the same table the rules use.</li>
              <li>Fill the bar in proportion, and name the next reward, not only the tier.</li>
              <li>Keep the earn rule on the card, where leaves are shown.</li>
            </List>
            <Small className="mt-4">
              Cause unknown: this may be a staging placeholder. Confirm with the team before
              treating it as a calculation error.
            </Small>
          </>
        }
      >
        <Before name="37-loyalty-program" alt="Loyalty card, 0 leaves, 10 away" />
        <Fig
          cap="After"
          tag="Proposal"
          note="Shown with 3 leaves, what a ₱195 order earns if the app rounds down."
        >
          <LoyaltyAfter />
        </Fig>
      </FixSection>

      <FixSection
        id="fix4"
        alt
        title="Let a new user get in, and say why a store can’t serve."
        text={
          <>
            <Tags ids={["A4", "A6", "A11"]} goal="First orders" />
            <P>
              Browse Now led to a location screen with one Continue button. After Don’t allow, the
              same screen returned, and a second Continue opened system settings. Seen once, before
              location was granted; not re-tested.
            </P>
            <P>
              At the Parqal store every Popular drink was “Unavailable” with no reason, though the
              picker didn’t mark it closed. At MOA the same drinks could be ordered.
            </P>
            <List className="mt-4">
              <li>Add “Choose a store instead” under Continue, so location is optional.</li>
              <li>
                When a store can’t take orders, say so at the top of its menu and offer the nearest
                store that can.
              </li>
            </List>
          </>
        }
      >
        <Before name="09-after-location-denied" alt="Location screen shown again after denying" />
        <Fig cap="After · location" tag="Proposal">
          <LocationAfter />
        </Fig>
        <Fig cap="After · store can’t serve" tag="Proposal">
          <StoreCantServe />
        </Fig>
      </FixSection>

      <FixSection
        id="fix5"
        title="Readable, reachable, rewarding."
        text={
          <>
            <Tags ids={["C1", "C2", "C3", "C4"]} goal="All four goals" />
            <P>
              Measured from the saved screenshots: the grey and green the app uses most are too
              light to read comfortably, the quantity buttons are half the recommended touch size,
              and the last screen of an order is a receipt. These sit at the pay and collect
              moments, so they bear on all four goals.
            </P>
            <div className="mt-5 max-w-[66ch]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pair (sampled)</TableHead>
                    <TableHead>Now</TableHead>
                    <TableHead>Proposed</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contrastRows.map((r) => (
                    <TableRow key={r[0]}>
                      {r.map((c, i) => (
                        <TableCell key={i} className="whitespace-normal">
                          {c}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <Small className="mt-3">
              “Now” values are sampled from screenshots (about 25 pairs). “Proposed” values are
              calculated, not tested on a device.
            </Small>
            <List className="mt-4">
              <li>Steppers and “+” keep their look but get a 48 dp hit area with 8 dp between them.</li>
              <li>Place Order says what is missing instead of going silent.</li>
              <li>The collected screen ends on a reward and “Order again”.</li>
            </List>
          </>
        }
      >
        <Before name="40-completed-order-detail" alt="Completed order screen ending on Share Your Feedback" />
        <Fig cap="After · checkout" tag="Proposal">
          <CheckoutTargets />
        </Fig>
        <Fig
          cap="After · collected"
          tag="Proposal"
          note="Shown with +3, if leaves round down. Whether wallet orders earn leaves is still open (A15)."
        >
          <Collected />
        </Fig>
      </FixSection>
    </>
  )
}
