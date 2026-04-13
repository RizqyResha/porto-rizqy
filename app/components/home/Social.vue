<script setup lang="ts">
const socialMediaRegexMap = [
  { regex: /github\.com/, name: 'GitHub', icon: 'custom:github' },
  { regex: /twitter\.com/, name: 'X / Twitter', icon: 'custom:x' },
  { regex: /linkedin\.com/, name: 'LinkedIn', icon: 'custom:linkedin' },
  { regex: /instagram\.com/, name: 'Instagram', icon: 'custom:instagram' },
  { regex: /spotify\.com/, name: 'Spotify', icon: 'custom:spotify' },
]

const { socials } = useAppConfig()
const mappedSocials = Object.values(socials)
  .filter((link): link is string => Boolean(link))
  .map((link) => {
    const foundSocial = socialMediaRegexMap.find(social => social.regex.test(link))
    if (!foundSocial) return null
    const { name, icon } = foundSocial
    return { name, link, icon }
  })
  .filter((social): social is { name: string, link: string, icon: string } => Boolean(social))
</script>

<template>
  <div
    v-if="mappedSocials.length"
    class="my-7 flex items-center justify-center gap-6 sm:gap-10"
  >
    <NuxtLink
      v-for="social in mappedSocials"
      :key="social.name"
      :to="social.link"
      target="_blank"
      class="flex items-center justify-center"
      :aria-label="'Go to ' + social.name + ' profile'"
    >
      <UIcon
        :name="social.icon"
        class="size-6 text-muted transition-all duration-300 hover:text-neutral-300"
        :alt="social.name + ' logo'"
        :aria-label="social.name + ' logo'"
      />
    </NuxtLink>
  </div>
</template>
