import {
  Body,
  Box,
  Btn,
  Check,
  H6,
  Hd,
  Ic,
  Ill,
  Leaf,
  LoyaltyCard,
  NavBar,
  Phone,
  Sub,
  Tabs,
  Earn,
  Warn,
} from "./ui"

const cup = "rounded-[3px] bg-[#d9d2c8]"

export function CheckoutAfter() {
  return (
    <Phone>
      <Hd back>Checkout</Hd>
      <Body>
        <H6>Pickup</H6>
        <Box>
          <Ic />
          <div>
            <b>The Matcha Tokyo - MOA</b>
            <Sub>Seaside Boulevard, 3rd Floor</Sub>
          </div>
        </Box>
        <Box className="bg-[#f6f6f6]">
          <Ic className="bg-[#e6e6e6]" />
          <b>Today, ASAP (15 - 30 mins)</b>
        </Box>
        <H6>1 Item(s)</H6>
        <Box>
          <Ic className={cup} />
          <div>
            <b>Salted Cream Latte</b>
            <Sub>Hot</Sub>
          </div>
          <div className="ml-auto text-right">₱195</div>
        </Box>
        <H6>Payment Details</H6>
        <Box sel>
          <Ic className="bg-[#cfe0b3]" />
          <div>
            <b>My Wallet</b>
            <Sub>Balance ₱9,905.00</Sub>
          </div>
        </Box>
        <Earn>
          <b>+3</b> leaves with this order. Added when you collect it.
        </Earn>
      </Body>
      <div className="mt-auto border-t border-[#eee]">
        <Btn>Place Order ₱195</Btn>
      </div>
    </Phone>
  )
}

export function WalletLow() {
  return (
    <Phone>
      <Hd back>Payment</Hd>
      <Body>
        <H6>Choose payment</H6>
        <Box className="opacity-85">
          <Ic />
          <div>
            <b>My Wallet</b>
            <Sub>₱0.00</Sub>
          </div>
        </Box>
        <Warn>Not enough for ₱195. Add at least ₱195 to pay with your wallet.</Warn>
        <Btn kind="ghost" className="mx-0 mt-1.5 mb-2.5">
          Top up wallet
        </Btn>
        <Box>
          <Ic />
          <b>Card / E-Wallet</b>
        </Box>
        <Box>
          <Ic />
          <b>Add another card</b>
        </Box>
      </Body>
    </Phone>
  )
}

export function OrdersEmptyAfter() {
  return (
    <Phone>
      <Hd>Orders</Hd>
      <Tabs a="Active" b="Completed" />
      <Body center>
        <Ill />
        <H6 className="mt-1.5 text-sm">No orders yet</H6>
        <p>
          Your first drink earns Matcha Leaves.
          <br />1 leaf for every ₱50.
        </p>
      </Body>
      <Btn className="mb-2.5">Order your first drink</Btn>
      <NavBar on="ORDERS" />
    </Phone>
  )
}

export function NotificationsAfter() {
  return (
    <Phone>
      <Hd back>Notifications</Hd>
      <Body center>
        <Ill className="w-[90px]" />
        <H6 className="mt-1.5 text-sm">Nothing yet</H6>
        <p>We’ll tell you when your order is ready and when your leaves are added.</p>
      </Body>
      <Btn className="mb-1">Turn on notifications</Btn>
      <Btn kind="ghost" className="mt-0 mb-2.5">
        Not now
      </Btn>
    </Phone>
  )
}

export function LoyaltyAfter() {
  return (
    <Phone>
      <Hd back>Loyalty Program</Hd>
      <Body>
        <LoyaltyCard
          label="Matcha Leaves"
          big={
            <>
              <Leaf />3
            </>
          }
        >
          <div className="text-[9.5px] leading-[1.4]">
            88 leaves to Matcha Madeleine.
            <br />
            <span className="opacity-80">1 leaf for every ₱50 you spend.</span>
          </div>
        </LoyaltyCard>
        <H6>How It Works</H6>
        <Box sel>
          <Ic className="bg-tea" />
          <div>
            <b>Matcha Baby</b>
            <Sub>0 to 90 leaves</Sub>
          </div>
        </Box>
        {[
          ["Matcha Madeleine", "91 to 200 leaves"],
          ["Matchaholic", "201 to 340 leaves"],
          ["Matcha Lover", "341 and above"],
        ].map(([n, r]) => (
          <Box key={n}>
            <Ic />
            <div>
              <b>{n}</b>
              <Sub>{r}</Sub>
            </div>
          </Box>
        ))}
      </Body>
    </Phone>
  )
}

export function LocationAfter() {
  return (
    <Phone>
      <Body center className="pt-[60px]">
        <Ill className="h-20 w-[100px]" />
        <H6 className="text-sm">Find a store near you</H6>
        <p>We use your location to show the closest stores. You can also pick one yourself.</p>
      </Body>
      <Btn>Use my location</Btn>
      <Btn kind="ghost" className="mt-0 mb-[18px]">
        Choose a store instead
      </Btn>
    </Phone>
  )
}

export function StoreCantServe() {
  return (
    <Phone>
      <Hd>Menu</Hd>
      <Body>
        <Box>
          <Ic />
          <div>
            <b>The Matcha Tokyo - Parqal</b>
            <Sub>Pickup</Sub>
          </div>
        </Box>
        <Warn>This store isn’t taking orders right now.</Warn>
        <Box sel className="mt-2">
          <Ic className="bg-[#cfe0b3]" />
          <div>
            <b>Order from MOA instead</b>
            <Sub>Open · 15 to 30 mins</Sub>
          </div>
          <i className="mr-[3px] ml-auto size-[7px] rotate-45 border-t-[1.6px] border-r-[1.6px] border-[#666]" />
        </Box>
        <H6>Popular</H6>
        {["Salted Cream Latte", "Matcha Latte"].map((n) => (
          <Box key={n} dim>
            <Ic className={cup} />
            <div>
              <b>{n}</b>
              <Sub>Unavailable at this store</Sub>
            </div>
          </Box>
        ))}
      </Body>
    </Phone>
  )
}

export function CheckoutTargets() {
  const step =
    "flex size-[34px] items-center justify-center rounded-full bg-tea-d text-[15px] text-white outline-[1.5px] -outline-offset-[5px] outline-amber outline-dashed"
  return (
    <Phone>
      <Hd back>Checkout</Hd>
      <Body>
        <H6>1 Item(s)</H6>
        <Box>
          <Ic className={cup} />
          <div>
            <b>Salted Cream Latte</b>
            <Sub>Hot</Sub>
          </div>
          <div className="ml-auto text-right">₱195</div>
        </Box>
        <div className="mt-0.5 mb-1.5 flex items-center justify-end gap-2.5">
          <span className={step}>−</span>
          <b>1</b>
          <span className={step}>+</span>
        </div>
        <div className="text-right text-[9px] text-amber">dashed = 48 dp hit area</div>
        <H6>Payment Details</H6>
        <Box>
          <Ic />
          <b>Choose Payment</b>
          <div className="ml-auto text-tea-d">Required</div>
        </Box>
      </Body>
      <div className="px-3 text-center text-[9px] text-[#555]">
        Choose a payment method to place your order
      </div>
      <div className="mt-auto border-t border-[#eee]">
        <Btn kind="off">Place Order ₱195</Btn>
      </div>
    </Phone>
  )
}

export function Collected() {
  return (
    <Phone>
      <Hd back>Completed order</Hd>
      <Body>
        <Earn className="mt-1">
          <Check /> Collected. Thank you.
        </Earn>
        <LoyaltyCard label="Leaves added" big="+3">
          <div className="text-[9.5px]">88 to Matcha Madeleine</div>
        </LoyaltyCard>
        <H6>Salted Cream Latte · Hot</H6>
        <Box>
          <Ic />
          <div>
            <Sub>The Matcha Tokyo - MOA</Sub>
            <b>₱195 · My Wallet</b>
          </div>
        </Box>
      </Body>
      <Btn>Order again</Btn>
      <Btn kind="ghost" className="mt-0 mb-2.5">
        Share your feedback
      </Btn>
    </Phone>
  )
}

export function WelcomeConcept() {
  return (
    <Phone dashed stamp>
      <Body center className="pt-11">
        <Ill className="w-[110px]" />
        <H6 className="mt-2.5 text-[15px]">
          Your first drink
          <br />
          is a welcome gift
        </H6>
        <p>
          [Offer to be set by the team]
          <br />
          Applied at checkout on your first order.
        </p>
      </Body>
      <Btn>Sign up and claim</Btn>
      <Btn kind="ghost" className="mt-0 mb-[18px]">
        Browse the menu first
      </Btn>
    </Phone>
  )
}

export function ReorderConcept() {
  return (
    <Phone dashed stamp>
      <Hd className="mt-3.5">The Matcha Tokyo</Hd>
      <Body>
        <H6>Order again</H6>
        <Box className="items-start p-2.5">
          <Ic className={`${cup} size-[38px]`} />
          <div>
            <b>Salted Cream Latte</b>
            <Sub>Hot · MOA · ₱195</Sub>
            <Sub className="mt-0.5 text-tea-d">Open now · 15 to 30 mins</Sub>
          </div>
        </Box>
        <Btn className="mx-0 mt-0.5 mb-2">Reorder</Btn>
        <Warn>If the store is closed or the drink is unavailable, we’ll suggest the nearest store that has it.</Warn>
      </Body>
      <NavBar on="HOME" />
    </Phone>
  )
}
