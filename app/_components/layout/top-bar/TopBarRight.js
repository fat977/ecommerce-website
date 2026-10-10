import { LogIn } from "lucide-react";
import Link from "next/link";
import CountryDropdown from "./dropdown/CountryDropdown";
import LanguageDropdown from "./dropdown/LanguageDropdown";
import getUser from "@/app/_lib/user";

async function TopBarRight() {
  const user = await getUser();
  return (
    <ul className="flex gap-3 items-center">
      <li><LanguageDropdown /></li>
      <li><CountryDropdown /></li>
      {!user && <li><Link href="/auth/signin"><LogIn /></Link></li>}
      
    </ul>
  )
}

export default TopBarRight