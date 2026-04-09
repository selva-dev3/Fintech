/* 
  Supabase Edge Function: invoice-notification
  Triggered by Webhook when invoice status becomes 'paid'
*/

Deno.serve(async (req) => {
  const { record, old_record } = await req.json()

  // Only trigger if status changed to 'paid'
  if (record.status === 'paid' && old_record?.status !== 'paid') {
    const { client_name, amount, client_email } = record

    console.log(`Sending thank you to ${client_name} for $${amount}`)

    // Example: Sending to a Slack Webhook
    /*
    await fetch(Deno.env.get("SLACK_WEBHOOK_URL"), {
      method: "POST",
      body: JSON.stringify({
        text: `💰 Invoice Paid! ${client_name} just paid $${amount}.`
      })
    })
    */

    // Example: Sending Email via Resend
    /*
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${Deno.env.get("RESEND_API_KEY")}` },
      body: JSON.stringify({
        from: "billing@yourcompany.com",
        to: client_email,
        subject: "Thank you for your payment!",
        text: `Hi ${client_name}, we've received your payment of $${amount}.`
      })
    })
    */
  }

  return new Response(JSON.stringify({ message: "Processed" }), {
    headers: { "Content-Type": "application/json" },
  })
})
