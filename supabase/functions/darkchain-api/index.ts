
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" }
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const db = createClient(url, serviceKey, { auth: { persistSession: false } });
  const client = createClient(url, anonKey, {
    auth: { persistSession: false },
    global: { headers: token ? { Authorization: "Bearer " + token } : {} }
  });

  const { data: authData } = token
    ? await client.auth.getUser(token)
    : { data: { user: null } };

  const user = authData?.user ?? null;
  const path = new URL(req.url).pathname.split("/").pop();

  const requireAdmin = async () => {
    if (!user) return false;
    const { data, error } = await db.from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    return !error && !!data;
  };

  try {
    if (req.method === "GET" && path === "packages") {
      const { data, error } = await db.from("packages")
        .select("id,name,price_usdt,duration_seconds,access_level,features")
        .eq("is_active", true).order("sort_order");

      if (error) throw error;

      const { data: payment } = await db.from("platform_settings")
        .select("setting_value").eq("setting_key", "payment").maybeSingle();

      return json({ packages: data, payment: payment?.setting_value ?? null });
    }

    if (!user) return json({ error: "Sign in required." }, 401);

    if (req.method === "POST" && path === "create-purchase") {
      const body = await req.json();

      const { data: pkg, error: pe } = await db.from("packages")
        .select("id,price_usdt").eq("id", body.package_id)
        .eq("is_active", true).single();

      if (pe || !pkg) return json({ error: "Package not found." }, 404);

      const { data, error } = await db.from("purchases")
        .insert({
          user_id: user.id,
          package_id: pkg.id,
          amount_usdt: pkg.price_usdt
        })
        .select("id,amount_usdt,payment_network,payment_status").single();

      if (error) throw error;

      const { data: settings } = await db.from("platform_settings")
        .select("setting_value").eq("setting_key", "payment").single();

      return json({ purchase: data, payment: settings?.setting_value ?? null }, 201);
    }

    if (req.method === "POST" && path === "payment-txid") {
      const { purchase_id, txid } = await req.json();

      const { data, error } = await client.rpc("dc_submit_payment_txid", {
        p_purchase_id: purchase_id,
        p_txid: txid
      });

      if (error) return json({ error: error.message }, 400);
      return json(data);
    }

    if (req.method === "GET" && path === "my-purchases") {
      const { data, error } = await db.from("purchases")
        .select("id,user_id,package_id,amount_usdt,payment_network,payment_txid,payment_status,created_at,packages(name)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return json({ purchases: data ?? [] });
    }

    if (req.method === "GET" && path === "admin-purchases") {
      if (!(await requireAdmin())) return json({ error: "Administrator access required." }, 403);

      const { data, error } = await db.from("purchases")
        .select("id,user_id,package_id,amount_usdt,payment_network,payment_txid,payment_status,created_at,profiles(email),packages(name)")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return json({ purchases: data ?? [] });
    }

    if (req.method === "POST" && path === "admin-verify-purchase") {
      if (!(await requireAdmin())) return json({ error: "Administrator access required." }, 403);

      const { purchase_id } = await req.json();
      const { data, error } = await client.rpc("dc_admin_verify_purchase", {
        p_purchase_id: purchase_id
      });

      if (error) return json({ error: error.message }, 400);
      return json(data);
    }

    if (req.method === "POST" && path === "admin-reject-purchase") {
      if (!(await requireAdmin())) return json({ error: "Administrator access required." }, 403);

      const { purchase_id, reason } = await req.json();
      const { data, error } = await client.rpc("dc_admin_reject_purchase", {
        p_purchase_id: purchase_id,
        p_reason: reason || "Payment could not be verified"
      });

      if (error) return json({ error: error.message }, 400);
      return json(data);
    }

    if (req.method === "POST" && path === "activate-code") {
      const { code } = await req.json();
      const { data, error } = await client.rpc("dc_activate_code", { p_code: code });

      if (error) return json({ error: error.message }, 400);
      return json(data);
    }

    if (req.method === "GET" && path === "my-access") {
      const { data, error } = await db.from("access_grants")
        .select("id,status,starts_at,expires_at,packages(name,access_level,features)")
        .eq("user_id", user.id).order("created_at", { ascending: false });

      if (error) throw error;

      const now = Date.now();
      return json({
        access: (data ?? []).map((g: any) => ({
          ...g,
          effective_status:
            g.status === "active" && new Date(g.expires_at).getTime() <= now
              ? "expired" : g.status
        }))
      });
    }

    if (req.method === "POST" && path === "admin-access-status") {
      const { grant_id, status } = await req.json();
      const { data, error } = await client.rpc("dc_admin_set_access_status", {
        p_grant_id: grant_id,
        p_status: status
      });

      if (error) return json({ error: error.message }, 403);
      return json({ success: data });
    }

    if (req.method === "POST" && path === "admin-extend-access") {
      const { grant_id, extra_seconds } = await req.json();
      const { data, error } = await client.rpc("dc_admin_extend_access", {
        p_grant_id: grant_id,
        p_extra_seconds: extra_seconds
      });

      if (error) return json({ error: error.message }, 403);
      return json({ success: !!data, expires_at: data });
    }

    return json({ error: "Unknown endpoint." }, 404);
  } catch (e) {
    console.error(e);
    return json({ error: "Request failed." }, 500);
  }
});
