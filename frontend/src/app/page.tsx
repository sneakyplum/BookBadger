"use client"


import { authClient } from '@/lib/auth-client'


const page = () => {

  const quickbooksFetch = async () => {
    const response = await authClient.signIn.social({
      provider: "quickbooks",
      callbackURL: "/",
    
    })

    console.log("QuickBooks sign-in response:", response)
  }

  return (
    <div>
      <button onClick={quickbooksFetch}>Connect to QuickBooks</button>
    </div>
  )
}

export default page