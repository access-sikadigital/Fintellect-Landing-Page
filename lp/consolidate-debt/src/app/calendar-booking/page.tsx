import type { Metadata } from "next";
import { Accent, FunnelCard, FunnelHero, FunnelPage } from "@/components/latest/FunnelChrome";
import { BookingCalendar } from "@/components/latest/BookingCalendar";

export const metadata: Metadata = {
  title: "Book your free lending review | Fintellect",
  description: "Pick a time for a free 15-minute phone call with Robert about rolling your business debts into one.",
};

/** Funnel step 2 (/calendar-booking): the GoHighLevel calendar, pre-filled from the quiz. */
export default function BookPage() {
  return (
    <FunnelPage>
      <FunnelHero
        eyebrow="Last step"
        title={
          <>
            Book your free 15-minute <Accent>lending review.</Accent>
          </>
        }
        intro="Pick a time for a phone call with Robert. He'll go through which lenders could roll your debts into one repayment and what that might look like for your business. No credit check and no obligation."
      />
      <FunnelCard>
        <BookingCalendar />
      </FunnelCard>
    </FunnelPage>
  );
}
