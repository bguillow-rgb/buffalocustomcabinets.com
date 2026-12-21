<template>
  <div class="form-card" v-reveal>
    <AppAlert v-if="sent" theme="success" title="Your email is ready to send.">
      Thanks, {{ sentName }}. Your email app should have opened with the request
      filled in; press send there. If it didn't open, call or text
      <a :href="SITE.phoneHref">{{ SITE.phone }}</a> or email
      <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>.
    </AppAlert>

    <AppForm v-else :schema="schema" error-alert="summary" @submit="onSubmit">
      <template #default="{ isSubmitting }">
        <div class="row g-3">
          <div class="col-12 col-md-6">
            <InputText name="name" label="Name" autocomplete="name" floating :asterisk="false" required />
          </div>
          <div class="col-12 col-md-6">
            <InputText name="phone" label="Phone" type="tel" autocomplete="tel" inputmode="tel" floating :asterisk="false" required />
          </div>
          <div class="col-12">
            <InputSelect name="project" label="Project" :options="projectOptions" placeholder="What are you thinking about?" floating required />
          </div>
          <div class="col-12">
            <InputTextarea name="message" label="Tell me about your project" :rows="5" floating :asterisk="false" required />
          </div>
          <div class="col-12 d-flex justify-content-end mt-4">
            <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
              Request a design consultation
            </button>
          </div>
        </div>
      </template>
    </AppForm>
  </div>
</template>

<script setup>
// No form backend: submitting opens the visitor's email app with the request
// addressed to Duse and filled in.
import { object, string } from 'yup';
import { toTypedSchema } from '@vee-validate/yup';
import { SITE, PROJECTS } from '~/utils/site';

const projectOptions = [
  'Kitchen cabinet refacing',
  ...PROJECTS.map((p) => p.label),
  'Something else',
];

const schema = toTypedSchema(
  object({
    name: string().trim().required('Your name is required.'),
    phone: string().trim().required('A phone number helps me get back to you.'),
    project: string().trim().required('Pick the closest one.'),
    message: string().trim().required('Tell me a little about it.'),
  }),
);

const sent = ref(false);
const sentName = ref('');

function onSubmit(values) {
  const subject = `Design consultation request: ${values.project}`;
  const body = `${values.message}\n\nName: ${values.name}\nPhone: ${values.phone}\nProject: ${values.project}`;
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  sentName.value = values.name.split(' ')[0];
  sent.value = true;
}
</script>

<style scoped lang="scss">
.form-card {
  padding: clamp(1.5rem, 5vw, 4rem);
  background: var(--bg-alt);
  border-radius: $radius-tile;
}
</style>
