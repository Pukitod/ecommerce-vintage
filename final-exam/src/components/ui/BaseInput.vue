<template> 
  <div> 
    <label :for="identity" class="fw-semibold"> 
      {{ label }} <span style="color: #cb3a31">*</span> 
      <slot></slot>
    </label> 

    <input 
      :class="[{'d-none': isImage}, 'form-control']"
      :type="type"
      :id="identity"
      :placeholder="placeholder"
      :readonly="readonly === '1'"
      :value="type !== 'file' ? modelValue : null"
      @input="onInput"
      @keyup="$emit('keyInput', $event.target.value)"
      @focus="$emit('totalTimeFocus', $event.target.value)"
    /> 
  </div> 
</template>

<script setup>
const props = defineProps({ 
  type: { type: String, required: true }, 
  label: { type: String, required: true },
  identity: { type: String, required: true }, 
  placeholder: { type: String }, 
  readonly: { type: String, default: "0" }, 
  isImage: { type: Boolean, default: false },
  modelValue: { type: [String, Number] }
})

const emit = defineEmits(["update:modelValue", "input", "keyInput"]);

const onInput = (e) => {
  if (props.type === "file") {
    emit("input", e); // pass full event for file handling
  } else {
    emit("update:modelValue", e.target.value);
    emit("input", e);
  }
};
</script>
