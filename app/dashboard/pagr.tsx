import { createClient } from "@/lib/server"
import { redirect } from "next/navigation"

export default async function Dashboard() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return <h1>Bem-vindo {user.email}</h1>
}