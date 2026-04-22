"use client";

export default function TestEnv() {
  return (
    <div>
      <h1>Environment Variables Test</h1>
      <p>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
      <p>KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "Present" : "Missing"}</p>
    </div>
  );
}