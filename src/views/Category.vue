<template>
  <div class="categray">
    <div>
      <header class="category-header van-hairline--bottom">
        <van-icon name="arrow-left" @click="goHome" />
        <router-link class="header-search" to="./product-list?from=category">
          <van-icon name="search" />
        </router-link>
      </header>
      <nav-bar></nav-bar>
      <div class="search-wrap" ref="searchWrap">
        <list-scroll :scroll-data="state.categoryData" class="nav-side-wrapper">
          <ul class="nav-side">
            <li
              v-for="item in state.categoryData"
              :key="item.categoryId"
              v-text="item.categoryName"
              :class="{'active' : state.currentIndex == item.categoryId}"
              @click="selectMenu(item.categoryId)"
            ></li>
          </ul>
        </list-scroll>
        <div class="search-content">
          <list-scroll :scroll-data="state.categoryData" >
            <div class="swiper-container">
              <div class="swiper-wrapper">
                <template v-for="(category, index) in state.categoryData">
                  <div class="swiper-slide" v-if="state.currentIndex == category.categoryId" :key="index">
                    <div class="category-list" v-for="(products, index) in category.secondLevelCategoryVOS" :key="index">
                      <p class="catogory-title">{{products.categoryName}}</p>
                      <div class="product-item" v-for="(product, index) in products.thirdLevelCategoryVOS" :key="index" @click="selectProduct(product)">
                        <van-icon :name="getProductIcon(product.categoryName)" class="product-icon"/>
                        <p v-text="product.categoryName" class="product-title"></p>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </list-scroll>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import navBar from '@/components/NavBar.vue'
import listScroll from '@/components/ListScroll.vue'
import { getCategory } from "@/service/good"
import { showLoadingToast, closeToast } from 'vant'
const router = useRouter()
// composition API 获取 refs 的形式
const searchWrap = ref(null)
const state = reactive({
  categoryData: [],
  currentIndex: 15
})

onMounted(async () => {
  let $screenHeight = document.documentElement.clientHeight
  searchWrap.value.style.height = $screenHeight - 100 + 'px'
  showLoadingToast('加载中...')
  const { data } = await getCategory()
  closeToast()
  state.categoryData = data
})

const goHome = () => {
  router.push('/home')
}

const selectMenu = (index) => {
  state.currentIndex = index
}

const selectProduct = (item) => {
  console.log('item', item.categoryId)
  router.push({ path: '/product-list', query: { categoryId: item.categoryId } })
}

const getProductIcon = (categoryName) => {
  const iconMap = {
    '手机': 'phone-o',
    '电脑': 'desktop-o',
    '平板': 'pad-o',
    '耳机': 'earphone-o',
    '相机': 'photograph-o',
    '智能手表': 'clock-o',
    '充电器': 'charge-o',
    '数据线': 'bill-o',
    '手机壳': 'bag-o',
    '贴膜': 'shield-o',
    '音响': 'music-o',
    '键盘': 'keyboard-o',
    '鼠标': 'mouse-o',
    '显示器': 'desktop-o',
    '路由器': 'wifi-o',
    '移动电源': 'battery-o',
    '存储卡': 'card-o',
    'U盘': 'usb-o',
    '硬盘': 'disk-o',
    '网络设备': 'wifi-o',
    '办公设备': 'desktop-o',
    '打印机': 'printer-o',
    '投影仪': 'video-o',
    '扫描仪': 'scan-o',
    '其他': 'apps-o'
  }
  return iconMap[categoryName] || 'apps-o'
}
</script>
<style lang="scss" scoped>
  @use '../common/style/mixin.scss' as *;
  .categray {
    .category-header {
      background: #fff;
      position: fixed;
      left: 0;
      top: 0;
      @include fj();
      align-items: center;
      @include wh(100%, 50px);
      padding: 0 15px;
      box-sizing: border-box;
      font-size: 15px;
      color: #656771;
      z-index: 10000;
      .van-icon-arrow-left {
        font-size: 18px;
      }
      .header-search {
        display: flex;
        align-items: center;
        width: 80%;
        height: 20px;
        margin: 10px auto;
        padding: 5px 0;
        color: #232326;
        background: #F7F7F7;
        border-radius: 20px;
        .van-icon-search {
          padding: 0px 5px;
          margin-left: 5px;
          font-size: 12px;
        }
      }
    }
  }
  .search-wrap {
    @include fj();
    width: 100%;
    margin-top: 50px;
    background: #F8F8F8;
    .nav-side-wrapper {
      width: 28%;
      height: 100%;
      overflow: hidden;
      .nav-side {
        width: 100%;
        @include boxSizing();
        background: #F8F8F8;
        li {
          width: 100%;
          height: 56px;
          text-align: center;
          line-height: 56px;
          font-size: 14px;
          &.active {
            color: $primary;
            background: #fff;
          }
        }
      }
    }
    .search-content {
      width: 72%;
      height: 100%;
      padding: 0 10px;
      background: #fff;
      overflow-y: scroll;
      touch-action: pan-y;
      * {
          touch-action: pan-y;
        }
      @include boxSizing();
      .swiper-container {
        width: 100%;
        .swiper-slide {
          width: 100%;
          .category-list {
            display: flex;
            flex-wrap: wrap;
            flex-shrink: 0;
            width: 100%;
            .catogory-title {
              width: 100%;
              font-size: 17px;
              font-weight: 500;
              padding: 20px 0;
            }
            .product-item {
              width: 33.3333%;
              margin-bottom: 10px;
              text-align: center;
              font-size: 15px;
              .product-icon {
                font-size: 30px;
                color: #656771;
              }
            }
          }
        }
      }
    }
  }

</style>