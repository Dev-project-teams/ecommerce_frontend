"use server"
import SetCookieButton from "@/components/set-cookie-btn";
import CategoryTable from "./table";
import { getSessionValue } from "@/app/api/optimize-test/test-2/route";

export default async function CategoryListingPage() {
    const res = await getSessionValue();
    return <> <SetCookieButton /> <CategoryTable /></>;
}