<template>
  <div class="order-detail-box">
    <s-header :name="'订单详情'"></s-header>
    <div class="order-status">
      <div class="status-item">
        <label>订单状态：</label>
        <span>{{ state.detail.orderStatusString }}</span>
      </div>
      <div class="status-item">
        <label>订单编号：</label>
        <span>{{ state.detail.orderNo }}</span>
      </div>
      <div class="status-item">
        <label>下单时间：</label>
        <span>{{ state.detail.createTime }}</span>
      </div>
      <van-button v-if="state.detail.orderStatus == 3" style="margin-bottom: 10px" color="#1baeae" block @click="handleConfirmOrder(state.detail.orderNo)">确认收货</van-button>
      <van-button v-if="state.detail.orderStatus == 0" style="margin-bottom: 10px" color="#1baeae" block @click="showPayFn">去支付</van-button>
      <van-button v-if="!(state.detail.orderStatus < 0 || state.detail.orderStatus == 4)" block @click="handleCancelOrder(state.detail.orderNo)">取消订单</van-button>
    </div>
    <div class="order-price">
      <div class="price-item">
        <label>商品金额：</label>
        <span>¥ {{ state.detail.totalPrice }}</span>
      </div>
      <div class="price-item">
        <label>配送方式：</label>
        <span>普通快递</span>
      </div>
    </div>
    <van-card
      v-for="item in state.detail.newBeeMallOrderItemVOS"
      :key="item.goodsId"
      style="background: #fff"
      :num="item.goodsCount"
      :price="item.sellingPrice"
      desc="全场包邮"
      :title="item.goodsName"
      :thumb="$filters.prefix(item.goodsCoverImg)"
    />
    <van-dialog
      v-model:show="state.showDialog"
      :title="state.dialogTitle"
      :show-cancel-button="true"
      confirm-button-text="确定"
      cancel-button-text="取消"
      confirm-button-color="#1baeae"
      cancel-button-color="#666666"
      @confirm="handleDialogConfirm"
    >
      <div class="dialog-content">{{ state.dialogContent }}</div>
    </van-dialog>
    <van-popup
      v-model:show="state.showPay"
      position="bottom"
      :style="{ height: '24%' }"
    >
      <div :style="{ width: '90%', margin: '0 auto', padding: '20px 0' }">
        <van-button :style="{ marginBottom: '10px' }" color="#1989fa" block @click="handlePayOrder(state.detail.orderNo, 1)">支付宝支付</van-button>
        <van-button color="#4fc08d" block @click="handlePayOrder(state.detail.orderNo, 2)">微信支付</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import sHeader from '@/components/SimpleHeader.vue'
import { getOrderDetail, cancelOrder, confirmOrder, payOrder } from '@/service/order'
import { showLoadingToast, closeToast, showSuccessToast } from 'vant'
import { useRoute } from 'vue-router'
const route = useRoute()
const state = reactive({
  detail: {},
  showPay: false,
  showDialog: false,
  dialogTitle: '',
  dialogContent: '',
  dialogAction: '',
  dialogId: ''
})

onMounted(() => {
  init()
})

const init = async () => {
  showLoadingToast({
    message: '加载中...',
    forbidClick: true
  });
  const { id } = route.query
  const { data } = await getOrderDetail(id)
  state.detail = data
  closeToast()
}

const handleCancelOrder = (id) => {
  state.dialogTitle = '确认取消订单？'
  state.dialogContent = '确定要取消该订单吗？'
  state.dialogAction = 'cancel'
  state.dialogId = id
  state.showDialog = true
}

const handleConfirmOrder = (id) => {
  state.dialogTitle = '确认收货'
  state.dialogContent = '确定要确认收货吗？'
  state.dialogAction = 'confirm'
  state.dialogId = id
  state.showDialog = true
}

const handleDialogConfirm = async () => {
  state.showDialog = false
  if (state.dialogAction === 'cancel') {
    const res = await cancelOrder(state.dialogId)
    if (res.resultCode == 200) {
      showSuccessToast('取消成功')
      init()
    }
  } else if (state.dialogAction === 'confirm') {
    const res = await confirmOrder(state.dialogId)
    if (res.resultCode == 200) {
      showSuccessToast('确认成功')
      init()
    }
  }
}

const showPayFn = () => {
  state.showPay = true
}

const handlePayOrder = async (id, type) => {
  await payOrder({ orderNo: id, payType: type })
  state.showPay = false
  init()
}


</script>

<style lang="scss" scoped>
  .order-detail-box {
    background: #f7f7f7;
    .order-status {
      background: #fff;
      padding: 20px;
      font-size: 15px;
      .status-item {
        margin-bottom: 10px;
        label {
          color: #999;
        }
      }
    }
    .order-price {
      background: #fff;
      margin: 20px 0;
      padding: 20px;
      font-size: 15px;
      .price-item {
        margin-bottom: 10px;
        label {
          color: #999;
        }
      }
    }
    .van-card {
      margin-top: 0;
    }
    .van-card__content {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .dialog-content {
      margin: 20px 0;
      text-align: center;
    }
  }
</style>
