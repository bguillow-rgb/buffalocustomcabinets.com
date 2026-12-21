<template>
  <div class="form-card" v-reveal>
    <AppAlert v-if="sent" theme="success" title="Got it.">
      Thanks, {{ sentName }}. Your request is on its way to me and I'll call you
      back. If it's urgent, call or text <a :href="SITE.phoneHref">{{ SITE.phone }}</a>.
    </AppAlert>

    <template v-else>
    <AppAlert v-if="failed" theme="danger" title="That didn't go through.">
      Sorry about that. Please call or text <a :href="SITE.phoneHref">{{ SITE.phone }}</a>
      or email <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a> and I'll get right back to you.
    </AppAlert>

    <AppForm :schema="schema" error-alert="summary" @submit="onSubmit">
      <template #default="{ isSubmitting }">
        <div class="row g-3">
          <div class="col-12 col-md-6">
            <InputText name="name" label="Name" autocomplete="name" floating :asterisk="false" required />
          </div>
          <div class="col-12 col-md-6">
            <InputText name="phone" label="Phone" type="tel" autocomplete="tel" inputmode="tel" floating :asterisk="false" required />
          </div>
          <div class="col-12">
            <InputText name="email" label="Email (optional)" type="email" autocomplete="email" inputmode="email" floating :asterisk="false" />
          </div>
          <div class="col-12">
            <InputSelect name="project" label="Project" :options="projectOptions" placeholder="What are you thinking about?" floating required />
          </div>
          <div class="col-12">
            <InputTextarea name="message" label="Tell me about your project" :rows="5" floating :asterisk="false" required />
          </div>
          <div class="col-12 d-flex justify-content-end mt-4">
            <!-- Spam trap: people never see or fill this. -->
            <input type="checkbox" name="botcheck" class="d-none" tabindex="-1" autocomplete="off" v-model="botcheck">
            <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
              <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2" aria-hidden="true" />
              Request a design consultation
            </button>
          </div>
        </div>
      </template>
    </AppForm>
    </template>
  </div>
</template>

<script setup>
// Sends the request to Duse's inbox through Web3Forms (see utils/leads.js).
// If sending fails, the visitor is shown the phone number and email instead.
import { object, string } from 'yup';
import { toTypedSchema } from '@vee-validate/yup';
import { SITE, PROJECTS } from '~/utils/site';
import { sendLead } from '~/utils/leads';

const projectOptions = [
  'Kitchen cabinet refacing',
  ...PROJECTS.map((p) => p.label),
  'Something else',
];

const schema = toTypedSchema(
  object({
    name: string().trim().required('Your name is required.'),
    phone: string().trim().required('A phone number helps me get back to you.'),
    email: string().trim().email("That email doesn't look right."),
    project: string().trim().required('Pick the closest one.'),
    message: string().trim().required('Tell me a little about it.'),
  }),
);

const sent = ref(false);
const failed = ref(false);
const sentName = ref('');
const botcheck = ref(false);

async function onSubmit(values) {
  failed.value = false;
  try {
    await sendLead({
      subject: `New lead: ${values.project} (${values.name})`,
      name: values.name,
      phone: values.phone,
      ...(values.email ? { email: values.email } : {}),
      project: values.project,
      message: values.message,
      botcheck: botcheck.value,
    });
    window.gtag?.('event', 'generate_lead', { project: values.project });
    sentName.value = values.name.split(' ')[0];
    sent.value = true;
  } catch (err) {
    console.error('Lead form:', err);
    failed.value = true;
  }
}
</script>

<style scoped lang="scss">
.form-card {
  padding: clamp(1.5rem, 5vw, 4rem);
  background: var(--bg-alt);
  border-radius: $radius-tile;
}
</style>
