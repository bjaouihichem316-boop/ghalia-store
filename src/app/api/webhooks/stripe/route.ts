import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
  apiVersion: "2026-04-22.dahlia",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature")!;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      const orderNumber = `GHL-${Date.now().toString(36).toUpperCase()}`;

      const amountSubtotal = session.amount_subtotal ?? 0;
      const amountTotal = session.amount_total ?? 0;

      const shippingCollected = session.collected_information?.shipping_details;

      await prisma.order.create({
        data: {
          orderNumber,
          email: session.customer_details?.email || "",
          subtotal: new Prisma.Decimal(amountSubtotal / 100),
          shippingCost: new Prisma.Decimal(0),
          tax: new Prisma.Decimal(0),
          total: new Prisma.Decimal(amountTotal / 100),
          currency: session.currency || "usd",
          stripeSessionId: session.id,
          stripePaymentIntentId: session.payment_intent as string,
          shippingName: shippingCollected?.name || "",
          shippingAddress: [
            shippingCollected?.address?.line1,
            shippingCollected?.address?.line2,
          ].filter(Boolean).join(", "),
          shippingCity: shippingCollected?.address?.city || "",
          shippingState: shippingCollected?.address?.state || "",
          shippingZip: shippingCollected?.address?.postal_code || "",
          shippingCountry: shippingCollected?.address?.country || "",
          status: "PROCESSING",
        },
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
