<template>
  <div>
    <header class="home-header wrap" :class="{'active' : state.headerScroll}">
      <router-link to="./category"><van-icon name="apps-o" color="#fff" size="22px" /></router-link>
      <router-link class="header-search" to="./product-list?from=home">
        <span class="app-name">多多商城</span>
        <span class="search-title"> 山河无恙，人间皆安</span>
        <van-icon name="search" color="#fff" size="22px" />
      </router-link>
      <router-link class="login" tag="span" to="./login" v-if="!state.isLogin">登录</router-link>
      <router-link class="login" tag="span" to="./user" v-else>
        <van-icon name="manager-o" color="#fff" />
      </router-link>
    </header>
    <nav-bar />
    <swiper :list="state.swiperList"></swiper>
    <div class="category-list">
      <div v-for="item in state.categoryList" :key="item.categoryId" @click="tips">
        <van-icon :name="item.icon" />
        <span>{{item.name}}</span>
      </div>
    </div>
    <div class="good">
      <header class="good-header">新品上线</header>
      <van-skeleton title :row="3" :loading="state.loading">
        <div class="good-box">
          <div class="good-item" v-for="item in state.newGoodses" :key="item.goodsId" @click="goToDetail(item)">
            <img :src="$filters.prefix(item.goodsCoverImg)" alt="">
            <div class="good-desc">
              <div class="title">{{ item.goodsName }}</div>
              <div class="price">¥ {{ item.sellingPrice }}</div>
            </div>
          </div>
        </div>
      </van-skeleton>
    </div>
    <div class="good">
      <header class="good-header">热门商品</header>
      <van-skeleton title :row="3" :loading="state.loading">
        <div class="good-box">
          <div class="good-item" v-for="item in state.hots" :key="item.goodsId" @click="goToDetail(item)">
            <img :src="$filters.prefix(item.goodsCoverImg)" alt="">
            <div class="good-desc">
              <div class="title">{{ item.goodsName }}</div>
              <div class="price">¥ {{ item.sellingPrice }}</div>
            </div>
          </div>
        </div>
      </van-skeleton>
    </div>
    <div class="good" :style="{ paddingBottom: '100px'}">
      <header class="good-header">最新推荐</header>
      <van-skeleton title :row="3" :loading="state.loading">
        <div class="good-box">
          <div class="good-item" v-for="item in state.recommends" :key="item.goodsId" @click="goToDetail(item)">
            <img :src="$filters.prefix(item.goodsCoverImg)" alt="">
            <div class="good-desc">
              <div class="title">{{ item.goodsName }}</div>
              <div class="price">¥ {{ item.sellingPrice }}</div>
            </div>
          </div>
        </div>
      </van-skeleton>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import swiper from '@/components/Swiper.vue'
import navBar from '@/components/NavBar.vue'
import { getHome } from '@/service/home'
import { getLocal } from '@/common/js/utils'
import { showLoadingToast, closeToast, showToast } from 'vant'
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
const router = useRouter()
const state = reactive({
  swiperList: [], // 轮播图列表
  isLogin: false, // 是否已登录
  headerScroll: false, // 滚动透明判断
  hots: [],
  newGoodses: [],
  recommends: [],
  categoryList: [
    {
      name: '多多超市',
      icon: 'shopping-cart-o',
      categoryId: 100001
    }, {
      name: '多多服饰',
      icon: 'bag-o',
      categoryId: 100003
    }, {
      name: '全球购',
      icon: 'cart-circle-o',
      categoryId: 100002
    }, {
      name: '多多生鲜',
      icon: 'flower-o',
      categoryId: 100004
    }, {
      name: '多多到家',
      icon: 'home-o',
      categoryId: 100005
    }, {
      name: '充值缴费',
      icon: 'balance-o',
      categoryId: 100006
    }, {
      name: '9.9元拼',
      icon: 'gem-o',
      categoryId: 100007
    }, {
      name: '领劵',
      icon: 'coupon-o',
      categoryId: 100008
    }, {
      name: '省钱',
      icon: 'gold-coin-o',
      categoryId: 100009
    }, {
      name: '全部',
      icon: 'apps-o',
      categoryId: 100010
    }
  ],
  loading: true
})
onMounted(async () => {
  const token = getLocal('token')
  if (token) {
    state.isLogin = true
    // 获取购物车数据.
    cart.updateCart()
  }
  showLoadingToast({
    message: '加载中...',
    forbidClick: true
  });
  const { data } = await getHome()
  state.swiperList = data.carousels
  state.newGoodses = data.newGoodses
  state.hots = data.hotGoodses
  state.recommends = data.recommendGoodses
  state.loading = false
  closeToast()
})

nextTick(() => {
  document.body.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
    scrollTop > 100 ? state.headerScroll = true : state.headerScroll = false
  })
})

const goToDetail = (item) => {
  router.push({ path: `/product/${item.goodsId}` })
}

const tips = () => {
  showToast('敬请期待');
}
</script>

<style lang="scss" scoped >
  @use '../common/style/mixin.scss' as *;
  .home-header {
      position: fixed;
      left: 0;
      top: 0;
      @include wh(100%, 50px);
      @include fj();
      line-height: 50px;
      padding: 0 15px;
      @include boxSizing();
      font-size: 15px;
      color: #fff;
      z-index: 10000;
      &.active {
        background: $primary;
        .login {
          color: #fff;
        }
      }

      .header-search {
          display: flex;
          width: 74%;
          line-height: 20px;
          margin: 10px 0;
          padding: 5px 0;
          color: #232326;
          background: rgba(255, 255, 255, .7);
          border-radius: 20px;
          align-items: center;
          .app-name {
              padding: 0 10px;
              color: $primary;
              font-size: 20px;
              font-weight: bold;
              border-right: 1px solid #666;
          }
          .search-title {
              margin-left: 10px;
              font-size: 12px;
              color: #666;
              line-height: 21px;
          }
          .van-icon-search {
            margin-left: 8px;
            font-size: 20px;
          }
      }
      .login {
        color: #fff;
        line-height: 52px;
        .van-icon-manager-o {
          font-size: 20px;
          vertical-align: -3px;
        }
      }
  }
  .category-list {
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    width: 100%;
    padding-bottom: 13px;
    div {
      display: flex;
      flex-direction: column;
      width: 20%;
      text-align: center;
      .van-icon {
        font-size: 36px;
        margin: 13px auto 8px auto;
        color: #656771;
      }
    }
  }
  .good {
    .good-header {
      background: #f9f9f9;
      height: 50px;
      line-height: 50px;
      text-align: center;
      color: $primary;
      font-size: 16px;
      font-weight: 500;
    }
    .good-box {
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      .good-item {
        box-sizing: border-box;
        width: 50%;
        border-bottom: 1PX solid #e9e9e9;
        padding: 10px 10px;
        img {
          display: block;
          width: 120px;
          margin: 0 auto;
        }
        .good-desc {
          text-align: center;
          font-size: 14px;
          padding: 10px 0;
          .title {
            color: #222333;
          }
          .price {
            color: $primary;
          }
        }
        &:nth-child(2n + 1) {
          border-right: 1PX solid #e9e9e9;
        }
      }
    }
  }
</style>