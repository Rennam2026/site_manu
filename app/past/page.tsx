"use client"

import { createClient } from "@/lib/client"

export default function TestPage() {
  const supabase = createClient()

  async function testar() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: "teste@email.com",
      password: "123456",
    })

    console.log("DATA:", data)
    console.log("ERROR:", error)

    if (error) {
      alert(error.message)
    } else {
      alert("Funcionou")
    }
  }

  return (
    <div>
      <button onClick={testar}>
        Testar conexão
      </button>
    </div>
  )
}