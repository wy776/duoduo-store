<template>
  <div class="user-box">
    <s-header :name="'我的'" :noback="true"></s-header>
    <van-skeleton title :avatar="true" :row="3" :loading="state.loading">
      <div class="user-info">
        <div class="info">
          <img src="https://s.yezgea02.com/1604040746310/aaaddd.png"/>
          <div class="user-desc" v-if="state.isLogin">
            <span>昵称：{{ state.user.nickName }}</span>
            <span>登录名：{{ state.user.loginName }}</span>
            <span class="name">个性签名：{{ state.user.introduceSign }}</span>
          </div>
          <div class="user-desc" v-else>
            <span class="not-login">未登录</span>
            <span class="login-tip">请先登录</span>
          </div>
        </div>
      </div>
    </van-skeleton>
    <ul class="user-list" v-if="state.isLogin">
      <li class="van-hairline--bottom" @click="goTo('/order')">
        <span>我的订单</span>
        <van-icon name="arrow" />
      </li>
      <li class="van-hairline--bottom" @click="goTo('/setting')">
        <span>账号管理</span>
        <van-icon name="arrow" />
      </li>
      <li class="van-hairline--bottom" @click="goTo('/address', { from: 'mine' })">
        <span>地址管理</span>
        <van-icon name="arrow" />
      </li>
    </ul>
    <div class="login-btn-wrapper" v-else>
      <van-button round class="login-btn" color="#1baeae" type="primary" @click="goTo('/login')" block>立即登录</van-button>
    </div>
    <nav-bar></nav-bar>
  </div>
</template>

<script setup>
import { reactive, onMounted, watch } from 'vue'
import navBar from '@/components/NavBar.vue'
import sHeader from '@/components/SimpleHeader.vue'
import { getUserInfo } from '@/service/user'
import { useRouter, useRoute } from 'vue-router'
import { getLocal } from '@/common/js/utils'
const router = useRouter()
const route = useRoute()
const state = reactive({
  user: {},
  loading: true,
  isLogin: false
})

const checkLoginStatus = () => {
  const token = getLocal('token')
  state.isLogin = !!token
}

const fetchUserInfo = async () => {
  checkLoginStatus()
  if (!state.isLogin) {
    state.loading = false
    return
  }
  state.loading = true
  const { data } = await getUserInfo()
  state.user = data
  state.loading = false
}

onMounted(() => {
  fetchUserInfo()
})

// 监听路由变化，登录后刷新用户信息
watch(() => route.path, () => {
  if (route.path === '/user') {
    fetchUserInfo()
  }
})

const goTo = (r, query) => {
  router.push({ path: r, query: query || {} })
}
</script>

<style lang="scss" scoped>
  @use '../common/style/mixin.scss' as *;
  .user-box {
    .user-header {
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
      border-bottom: 1px solid #dcdcdc;
      .user-name {
        font-size: 14px;
      }
    }
    .user-info {
      width: 94%;
      margin: 10px;
      height: 115px;
      background: linear-gradient(90deg, $primary, #51c7c7);
      box-shadow: 0 2px 5px #269090;
      border-radius: 6px;
      .info {
        display: flex;
        width: 100%;
        height: 100%;
        padding: 25px 20px;
        @include boxSizing();
        img {
          @include wh(60px, 60px);
          border-radius: 50%;
          margin-top: 4px;
        }
        .user-desc {
          display: flex;
          flex-direction: column;
          margin-left: 10px;
          line-height: 20px;
          font-size: 14px;
          color: #fff;
          span {
            color: #fff;
            font-size: 14px;
            padding: 2px 0;
          }
          .not-login {
            font-size: 18px;
            font-weight: bold;
            padding: 8px 0;
          }
          .login-tip {
            font-size: 12px;
            opacity: 0.8;
          }
        }
      }
    }
    .user-list {
      padding: 0 20px;
      margin-top: 20px;
      li {
        height: 40px;
        line-height: 40px;
        display: flex;
        justify-content: space-between;
        font-size: 14px;
        .van-icon-arrow {
          margin-top: 13px;
        }
      }
    }
    .login-btn-wrapper {
      padding: 0 20px;
      margin-top: 20px;
      .login-btn {
        height: 44px;
        font-size: 16px;
      }
    }
  }
</style>
