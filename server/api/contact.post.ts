import type { ContactPayload, ContactResponse } from '~~/types/contact'

export default defineEventHandler(async (event): Promise<ContactResponse> => {
  const body = await readBody<ContactPayload>(event)
  const config = useRuntimeConfig(event)

  if (!body?.name || !body?.email || !body?.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide name, email, and message.'
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address.'
    })
  }

  const toEmail = config.contactToEmail
  const resendApiKey = config.resendApiKey

  if (toEmail && resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [toEmail],
        subject: `New portfolio message from ${body.name}`,
        html: `
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Message:</strong></p>
          <p>${body.message.replace(/\n/g, '<br>')}</p>
        `
      })
    })

    if (!response.ok) {
      throw createError({
        statusCode: 502,
        statusMessage: 'Email provider failed to send the message.'
      })
    }

    return {
      ok: true,
      message: 'Message sent successfully. I will get back to you soon.'
    }
  }

  console.info('Contact request received (demo mode):', {
    name: body.name,
    email: body.email,
    message: body.message
  })

  return {
    ok: true,
    message: 'Message received in demo mode. Configure RESEND_API_KEY and CONTACT_TO_EMAIL in your environment to send real emails.'
  }
})
