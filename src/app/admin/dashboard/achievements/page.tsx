import { getAllAdminData } from "@/lib/admin-actions";
import AchievementsManager from "./AchievementsManager";

export const dynamic = "force-dynamic";

export default async function AdminAchievementsPage() {
  const data = await getAllAdminData();
  return <AchievementsManager initialAchievements={data.achievements || []} />;
}
