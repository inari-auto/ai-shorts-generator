import { NextResponse } from "next/server";
import { readPublicSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

export async function POST() {
  const priceId = process.env.STRIPE_PRICE_ID_PRO;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!priceId || !siteUrl) {
    return NextResponse.json(
      { error: "Stripe の環境変数が未設定です。" },
      { status: 500 },
    );
  }

  if (!readPublicSupabaseEnv()) {
    return NextResponse.json(
      { error: "Supabase が未設定です。URL / anon key を .env.local に追加してください。" },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "ログインが必要です。" }, { status: 401 });
  }

  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: user.email,
    client_reference_id: user.id,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${siteUrl}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pricing?canceled=1`,
    metadata: { supabase_user_id: user.id },
    subscription_data: {
      metadata: { supabase_user_id: user.id },
    },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Checkout URL を取得できませんでした。" },
      { status: 500 },
    );
  }

  return NextResponse.json({ url: session.url });
}
