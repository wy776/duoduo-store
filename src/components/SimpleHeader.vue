<template>
  <header class="simple-header van-hairline--bottom">
    <van-icon v-if="!isback" name="arrow-left" @click="goBack" />
    <div class="simple-header-name">{{ name }}</div>
  </header>
  <div class="block" />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  name: {
    type: String,
    default: ''
  },
  back: {
    type: String,
    default: ''
  },
  noback: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['callback'])

const router = useRouter()
const isback = ref(props.noback)

const goBack = () => {
  if (!props.back) {
    router.go(-1)
  } else {
    router.push({ path: props.back })
  }
  emit('callback')
}
</script>

<style lang="scss" scoped>
  @use '../common/style/mixin.scss' as *;
  .simple-header {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10000;
    @include fj();
    @include wh(100%, 44px);
    line-height: 44px;
    padding: 0 10px;
    @include boxSizing();
    color: #252525;
    background: #fff;
    display: flex;
    align-items: center;
    .van-icon-arrow-left {
      font-size: 16px;
    }
    .simple-header-name {
      flex: 1;
      text-align: center;
      font-size: 14px;
    }
  }
  .block {
    height: 44px;
  }
</style>
