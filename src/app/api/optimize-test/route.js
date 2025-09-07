
"use server"
import { cookies } from 'next/headers';

// export async function createSession(userId) {
//     const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
//     const session = "ASDFBASED";
//     cookies().set('session', session, {
//         httpOnly: true,
//         secure: true,
//         expires: expiresAt,
//         sameSite: 'lax',
//         path: '/',
//     });
// }




// export async function getSession() {
//     const cookie = cookies().get('session')?.value;
//     const session = cookie;
//     return { session: session ? session : null, };
// }



export async function createSession(userId) {
    const cookieStore = cookies(); // still sync for setting
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    const session = "ASDFBASED";

    cookieStore.set("session", session, {
        httpOnly: true,
        secure: true,
        expires: expiresAt,
        sameSite: "lax",
        path: "/",
    });
}

export async function getSession() {
  const cookieStore = await cookies();       // ✅ await the cookie store
  const cookie = cookieStore.get("session")?.value;
  return { session: cookie ?? null };
} 