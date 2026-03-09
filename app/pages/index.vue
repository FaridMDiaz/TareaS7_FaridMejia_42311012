<script setup>
await navigateTo('/login')
</script>

<template>
  <div>
    <v-container class="fill-height" fluid>
      <v-row align="center" justify="center">
        <v-col cols="12" class="text-center">
          <v-progress-circular
            indeterminate
            color="primary"
            size="64"
          ></v-progress-circular>
          <p class="mt-4">Redirigiendo al login...</p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>