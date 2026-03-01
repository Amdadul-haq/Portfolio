<script setup lang="ts">
import type { ContactPayload, ContactResponse } from '~~/types/contact'

useSeoMeta({
  title: 'Contact',
  description: 'Get in touch for freelance, contract, or full-time frontend and full-stack opportunities.',
  ogTitle: 'Contact · Amdadul Haq Milon Portfolio',
  ogDescription: 'Send a message to discuss your project goals, timeline, and scope.',
  ogImage: '/og-image.svg'
})

const form = reactive<ContactPayload>({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const feedback = ref<{ type: 'success' | 'error'; text: string } | null>(null)

const submitForm = async () => {
  feedback.value = null
  isSubmitting.value = true

  try {
    const response = await $fetch<ContactResponse>('/api/contact', {
      method: 'POST',
      body: form
    })

    feedback.value = { type: 'success', text: response.message }
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (error) {
    feedback.value = {
      type: 'error',
      text: error instanceof Error ? error.message : 'Something went wrong. Please try again.'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="container-page py-14 sm:py-16">
    <h1 class="section-title">Contact</h1>
    <p class="section-subtitle">Share your project scope, timeline, and goals. I’ll respond as soon as possible.</p>

    <form class="mt-8 max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900" @submit.prevent="submitForm">
      <div>
        <label for="name" class="mb-1 block text-sm font-medium">Name</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700"
        >
      </div>

      <div>
        <label for="email" class="mb-1 block text-sm font-medium">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700"
        >
      </div>

      <div>
        <label for="message" class="mb-1 block text-sm font-medium">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="6"
          required
          class="w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700"
        ></textarea>
      </div>

      <BaseButton type="submit" :disabled="isSubmitting" class="disabled:cursor-not-allowed disabled:opacity-70">
        {{ isSubmitting ? 'Sending...' : 'Send Message' }}
      </BaseButton>

      <p v-if="feedback" class="text-sm" :class="feedback.type === 'success' ? 'text-emerald-600' : 'text-rose-600'">
        {{ feedback.text }}
      </p>
    </form>
  </div>
</template>
