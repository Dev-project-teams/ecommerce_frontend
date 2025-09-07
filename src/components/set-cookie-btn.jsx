"use client";

import { createSession } from "@/app/api/optimize-test/route";

export default function SetCookieButton() {
    const setSession = async () => await createSession()
    return <button onClick={setSession}>Set Cookie</button>;
}
