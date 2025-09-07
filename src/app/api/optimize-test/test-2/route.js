import { getSession } from "../route";

export async function getSessionValue() {
    const session = await getSession();
    console.log(session, 'session 23');

    return { session }; // ✅ return response
}
