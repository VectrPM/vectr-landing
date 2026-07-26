"use client";

import { useEffect } from "react";
import { initClientAnalytics } from "@/lib/analytics-client";

export default function PostHogProvider() {
    useEffect(() => {
        initClientAnalytics();
    }, []);

    return null;
}
