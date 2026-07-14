<template>
  <van-swipe class="my-swipe" :autoplay="3000" indicator-color="#fff">
    <van-swipe-item v-for="(item, index) in list" :key="index">
      <img :src="item.carouselUrl" alt="">
    </van-swipe-item>
  </van-swipe>
</template>

<script setup>
const props = defineProps({
  list: {
    type: Array,
    default: () => []
  }
})
</script>

<style lang='scss' scoped>
  .my-swipe {
    height: 200px;
    img {
      width: 100%;
      height: 100%;
    }
  }
</style>
