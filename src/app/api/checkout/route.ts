import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
  apiVersion: "2026-04-22.dahlia",
});

interface CheckoutItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
}

export async function POST(req: Request) {
  try {
    const { items } = await req.json() as { items: CheckoutItem[] };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const lineItems = items.map((item: CheckoutItem) => ({
      price_data: {
        currency: "usd" as const,
        product_data: {
          name: item.name,
          images: item.image ? [`https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${item.image}`] : [],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "FR", "DE", "IT", "ES", "AU", "JP", "AE"],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount" as const,
            fixed_amount: { amount: 2500, currency: "usd" as const },
            display_name: "Standard Shipping",
            delivery_estimate: {
              minimum: { unit: "business_day" as const, value: 5 },
              maximum: { unit: "business_day" as const, value: 10 },
            },
          },
        },
        {
          shipping_rate_data: {
            type: "fixed_amount" as const,
            fixed_amount: { amount: 0, currency: "usd" as const },
            display_name: "Free Shipping",
            delivery_estimate: {
              minimum: { unit: "business_day" as const, value: 7 },
              maximum: { unit: "business_day" as const, value: 14 },
            },
          },
        },
      ],
      metadata: {
        items: JSON.stringify(items.map((i: CheckoutItem) => ({ id: i.id, quantity: i.quantity }))),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
