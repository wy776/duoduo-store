<template>
  <div class="seting-box">
    <s-header :name="'账号管理'"></s-header>
    <div class="input-item">
      <van-field v-model="state.nickName" label="昵称" />
      <van-field v-model="state.introduceSign" label="个性签名" />
      <van-field v-model="state.password" type='password' label="修改密码" />
    </div>
    <van-button round class="save-btn" color="#1baeae" type="primary" @click="save" block>保存</van-button>
    <van-button round class="save-btn" color="#1baeae" type="primary" @click="showLogoutDialog = true" block>退出登录</van-button>

    <van-dialog
      v-model:show="showLogoutDialog"
      title="提示"
      :show-cancel-button="true"
      confirm-button-text="确定"
      cancel-button-text="取消"
      confirm-button-color="#1baeae"
      cancel-button-color="#666666"
      @confirm="handleLogout"
    >
      <div class="dialog-content">确定要退出登录吗？</div>
    </van-dialog>
  </div>
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import md5 from 'js-md5'
import sHeader from '@/components/SimpleHeader.vue'
import { getUserInfo, EditUserInfo, logout } from '@/service/user'
import { setLocal } from '@/common/js/utils'
import { showSuccessToast, showFailToast } from 'vant'

const router = useRouter()
const showLogoutDialog = ref(false)

const state = reactive({
  nickName: '',
  introduceSign: '',
  password: ''
})

onMounted(async () => {
  const { data } = await getUserInfo()
  state.nickName = data.nickName
  state.introduceSign = data.introduceSign
})

const save = async () => {
  const params = {
    introduceSign: state.introduceSign,
    nickName: state.nickName
  }
  if (state.password) {
    params.passwordMd5 = md5(state.password)
  } 
  await EditUserInfo(params)
  showSuccessToast('保存成功')
}

const handleLogout = async () => {
  const { resultCode } = await logout()
  if (resultCode == 200) {
    setLocal('token', '')
    showSuccessToast('退出成功')
    router.push('/home')
  } else {
    showFailToast('退出失败')
  }
}
</script>

<style lang="scss" scoped>
  .seting-box {
    .save-btn {
      width: 80%;
      margin: 20px auto ;
    }
    .dialog-content {
      padding: 20px;
      text-align: center;
      font-size: 14px;
      color: #666;
    }
  }
</style>
