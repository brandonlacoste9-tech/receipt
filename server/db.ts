import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, earlyAccessSignups, InsertEarlyAccessSignup } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

/**
 * Add a new early access signup
 */
export async function addEarlyAccessSignup(email: string): Promise<InsertEarlyAccessSignup | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add signup: database not available");
    return null;
  }

  try {
    // Generate a unique referral code
    const referralCode = `ref_${Math.random().toString(36).substring(2, 11)}`;

    await db.insert(earlyAccessSignups).values({
      email,
      referralCode,
      status: "pending",
    });

    return { email, referralCode, status: "pending" };
  } catch (error) {
    console.error("[Database] Failed to add early access signup:", error);
    return null;
  }
}

/**
 * Get early access signup by email
 */
export async function getEarlyAccessSignupByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get signup: database not available");
    return undefined;
  }

  const result = await db.select().from(earlyAccessSignups).where(eq(earlyAccessSignups.email, email)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Confirm early access signup
 */
export async function confirmEarlyAccessSignup(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot confirm signup: database not available");
    return false;
  }

  try {
    await db.update(earlyAccessSignups).set({
      status: "confirmed",
      confirmedAt: new Date(),
    }).where(eq(earlyAccessSignups.email, email));

    return true;
  } catch (error) {
    console.error("[Database] Failed to confirm signup:", error);
    return false;
  }
}


/**
 * Get all early access signups (admin only)
 */
export async function getAllEarlyAccessSignups() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get signups: database not available");
    return [];
  }

  try {
    const result = await db.select().from(earlyAccessSignups).orderBy(earlyAccessSignups.createdAt);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get signups:", error);
    return [];
  }
}

/**
 * Get early access signups by status (admin only)
 */
export async function getEarlyAccessSignupsByStatus(status: "pending" | "confirmed" | "unsubscribed") {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get signups: database not available");
    return [];
  }

  try {
    const result = await db.select().from(earlyAccessSignups).where(eq(earlyAccessSignups.status, status));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get signups by status:", error);
    return [];
  }
}

/**
 * Get signup count statistics
 */
export async function getSignupStats() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get stats: database not available");
    return { total: 0, confirmed: 0, pending: 0, unsubscribed: 0 };
  }

  try {
    const all = await db.select().from(earlyAccessSignups);
    const confirmed = all.filter(s => s.status === "confirmed").length;
    const pending = all.filter(s => s.status === "pending").length;
    const unsubscribed = all.filter(s => s.status === "unsubscribed").length;

    return {
      total: all.length,
      confirmed,
      pending,
      unsubscribed,
    };
  } catch (error) {
    console.error("[Database] Failed to get stats:", error);
    return { total: 0, confirmed: 0, pending: 0, unsubscribed: 0 };
  }
}
