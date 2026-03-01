<script setup lang="ts">
import { skills } from '~~/data/profile'
</script>

<template>
  <SectionWrapper
    id="skills"
    title="Skills"
    subtitle="A practical stack for shipping modern, scalable, and user-focused products."
  >
    <div class="flex flex-wrap gap-3">
      <BaseBadge v-for="skill in skills" :key="skill">
        {{ skill }}
      </BaseBadge>
    </div>
  </SectionWrapper>
</template>
