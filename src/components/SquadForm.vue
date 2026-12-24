<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Fighter } from '@/api/types'
import { useFightersStore } from '@/stores/fighters'
import { useSquadStore } from '@/stores/squad'
import {
  HIGHEST_POWER_LEVEL,
  isValidNickname,
  isValidPowerLevel,
  maxPowerLevel,
} from '@/utils/validate'

const props = defineProps<{ fighter?: Fighter }>()
const emit = defineEmits<{ close: [] }>()

const fighters = useFightersStore()
const squad = useSquadStore()
if (!props.fighter) fighters.load()

const dialog = ref<HTMLDialogElement>()
onMounted(() => dialog.value?.showModal())

const fighterId = ref<number | ''>('')
const nickname = ref('')
const powerLevel = ref<number | ''>('')
const submitted = ref(false)

const available = computed(() => fighters.fighters.filter((fighter) => !squad.has(fighter.id)))
const selected = computed(
  () => props.fighter ?? available.value.find((item) => item.id === fighterId.value),
)
const max = computed(() =>
  selected.value ? maxPowerLevel(selected.value.maxKi) : HIGHEST_POWER_LEVEL,
)
const nicknameError = computed(() => submitted.value && !isValidNickname(nickname.value))
const powerLevelError = computed(
  () => submitted.value && !isValidPowerLevel(powerLevel.value, max.value),
)

function submit() {
  submitted.value = true
  if (!selected.value) return

  const added = squad.add({
    fighter: selected.value,
    nickname: nickname.value,
    powerLevel: Number(powerLevel.value),
  })
  if (added) emit('close')
}
</script>

<template>
  <dialog ref="dialog" aria-labelledby="squad-form-title" @close="emit('close')">
    <h2 id="squad-form-title">
      {{ fighter ? $t('squad.addNamed', { name: fighter.name }) : $t('squad.add') }}
    </h2>

    <template v-if="!fighter">
      <p v-if="fighters.loading">{{ $t('fighters.loading') }}</p>
      <div v-else-if="fighters.failed" role="alert">
        <p>{{ $t('fighters.error') }}</p>
        <button type="button" @click="fighters.load()">{{ $t('fighters.retry') }}</button>
      </div>
    </template>

    <form novalidate @submit.prevent="submit">
      <label v-if="!fighter">
        {{ $t('squad.fighter') }}
        <select v-model="fighterId" :aria-invalid="submitted && fighterId === ''">
          <option value="" disabled>{{ $t('squad.choose') }}</option>
          <option v-for="item in available" :key="item.id" :value="item.id">
            {{ item.name }}
          </option>
        </select>
        <span v-if="submitted && fighterId === ''" class="error">{{ $t('squad.choose') }}</span>
      </label>
      <label>
        {{ $t('squad.nickname') }}
        <input v-model="nickname" type="text" :aria-invalid="nicknameError" />
        <span v-if="nicknameError" class="error">{{ $t('squad.nicknameError') }}</span>
      </label>
      <label>
        {{ $t('squad.powerLevel') }}
        <input v-model="powerLevel" type="number" :aria-invalid="powerLevelError" />
        <span v-if="powerLevelError" class="error">{{
          $t('squad.powerLevelError', { max: $n(max) })
        }}</span>
      </label>
      <div class="buttons">
        <button type="button" @click="emit('close')">{{ $t('squad.cancel') }}</button>
        <button type="submit" class="submit">{{ $t('squad.submit') }}</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
dialog {
  width: 25rem;
  max-width: 90%;
  padding: 1.5rem;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

dialog::backdrop {
  background: rgba(0, 0, 0, 0.4);
}

h2 {
  margin: 0 0 1rem;
  font-size: 1.25rem;
}

label {
  display: block;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
}

input,
select {
  display: block;
  width: 100%;
  height: 2.75rem;
  margin-top: 0.25rem;
  padding: 0 1rem;
  font: inherit;
  font-size: 1rem;
  font-weight: 400;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 2rem;
}

input:focus,
select:focus {
  border-color: var(--accent);
  outline: 3px solid #ffc56e;
}

[aria-invalid='true'] {
  border-color: #b3261e;
}

.error {
  font-weight: 400;
  color: #b3261e;
}

.buttons {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.buttons button {
  padding: 0.5rem 1.25rem;
  font: inherit;
  font-weight: 600;
  color: var(--text);
  background: none;
  border: none;
  border-radius: 2rem;
  cursor: pointer;
}

.buttons .submit {
  color: #fff;
  background: var(--accent);
}
</style>
