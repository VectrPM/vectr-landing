"use client";

import posthog from "posthog-js";
import { POSTHOG_API_HOST, POSTHOG_DEFAULTS, POSTHOG_PROJECT_TOKEN } from "@/lib/posthog-config";

let analyticsInitialized = false;

export function initClientAnalytics() {
    if (analyticsInitialized) return;

    posthog.init(POSTHOG_PROJECT_TOKEN, {
        api_host: POSTHOG_API_HOST,
        defaults: POSTHOG_DEFAULTS,
        autocapture: true,
        capture_pageview: true,
        capture_pageleave: true,
        capture_exceptions: true,
        session_recording: {
            maskAllInputs: false,
        },
    });

    analyticsInitialized = true;
}

export function captureClientEvent(event: string, properties?: Record<string, unknown>) {
    try {
        posthog.capture(event, {
            ...properties,
            pathname: typeof window !== "undefined" ? window.location.pathname : undefined,
        });
    } catch (error) {
        console.error("[Analytics] Failed to capture client event", { event, error });
    }
}

export function captureClientException(error: Error, properties?: Record<string, unknown>) {
    try {
        posthog.captureException(error, properties);
    } catch (captureError) {
        console.error("[Analytics] Failed to capture client exception", { error, captureError });
    }
}

export function identifyClientUser(distinctId: string, properties?: Record<string, unknown>) {
    try {
        posthog.identify(distinctId, properties);
    } catch (error) {
        console.error("[Analytics] Failed to identify client user", { distinctId, error });
    }
}

export function resetClientAnalytics() {
    try {
        posthog.reset();
    } catch (error) {
        console.error("[Analytics] Failed to reset client analytics", { error });
    }
}
