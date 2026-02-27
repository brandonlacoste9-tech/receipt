import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { addEarlyAccessSignup, getEarlyAccessSignupByEmail, confirmEarlyAccessSignup, getAllEarlyAccessSignups, getEarlyAccessSignupsByStatus, getSignupStats } from "./db";
import { notifyOwner } from "./_core/notification";
import { TRPCError } from "@trpc/server";
import { ENV } from "./_core/env";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  earlyAccess: router({
    signup: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        try {
          // Check if email already exists
          const existing = await getEarlyAccessSignupByEmail(input.email);
          if (existing) {
            return {
              success: false,
              message: "Email already registered for early access",
              status: existing.status,
            };
          }

          // Add the signup
          const signup = await addEarlyAccessSignup(input.email);
          if (!signup) {
            return {
              success: false,
              message: "Failed to register email",
            };
          }

          // Notify owner of new signup
          await notifyOwner({
            title: "New Early Access Signup",
            content: `${input.email} joined the ReceiptTrac early access list!`,
          });

          return {
            success: true,
            message: "Successfully registered for early access",
            referralCode: signup.referralCode,
          };
        } catch (error) {
          console.error("[Early Access] Signup error:", error);
          return {
            success: false,
            message: "An error occurred during signup",
          };
        }
      }),

    confirm: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        try {
          const success = await confirmEarlyAccessSignup(input.email);
          return {
            success,
            message: success ? "Email confirmed" : "Failed to confirm email",
          };
        } catch (error) {
          console.error("[Early Access] Confirm error:", error);
          return {
            success: false,
            message: "An error occurred during confirmation",
          };
        }
      }),
  }),

  admin: router({
    // Admin-only: Get all signups
    getAllSignups: protectedProcedure
      .query(async ({ ctx }) => {
        // Check if user is owner/admin
        if (ctx.user.openId !== ENV.ownerOpenId) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only the owner can access this resource",
          });
        }

        const signups = await getAllEarlyAccessSignups();
        return signups;
      }),

    // Admin-only: Get signups by status
    getSignupsByStatus: protectedProcedure
      .input(z.object({ status: z.enum(["pending", "confirmed", "unsubscribed"]) }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.openId !== ENV.ownerOpenId) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only the owner can access this resource",
          });
        }

        const signups = await getEarlyAccessSignupsByStatus(input.status);
        return signups;
      }),

    // Admin-only: Get statistics
    getStats: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.openId !== ENV.ownerOpenId) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only the owner can access this resource",
          });
        }

        const stats = await getSignupStats();
        return stats;
      }),
  }),
});

export type AppRouter = typeof appRouter;
