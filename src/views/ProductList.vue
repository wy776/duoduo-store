<template>
  <div class="product-list-wrap">
    <div class="product-list-content">
      <header class="category-header">
        <van-icon name="arrow-left" @click="goBack" />
        <div class="header-search">
          <van-icon name="search" />
          <input
            type="text"
            class="search-title"
            placeholder="请输入搜索关键词"
            v-model="state.keyword"/>
        </div>
        <span class="search-btn" @click="getSearch">搜索</span>
      </header>
      <van-tabs type="card" color="#1baeae" @click-tab="changeTab" >
        <van-tab title="推荐" name=""></van-tab>
        <van-tab title="新品" name="new"></van-tab>
        <van-tab title="价格" name="price"></van-tab>
      </van-tabs>
    </div>
    <div class="content">
      <van-pull-refresh v-model="state.refreshing" @refresh="onRefresh" class="product-list-refresh">
        <van-list
          v-model:loading="state.loading"
          :finished="state.finished"
          :finished-text="state.productList.length ? '没有更多了' : '搜索想要的商品'"
          @load="onLoad"
          @offset="10"
        >
          <!-- <p v-for="item in list" :key="item">{{ item }}</p> -->
          <template v-if="state.productList.length">
            <div class="product-item" v-for="(item, index) in state.productList" :key="index" @click="productDetail(item)">
              <img :src="$filters.prefix(item.goodsCoverImg)" />
              <div class="product-info">
                <p class="name">{{item.goodsName}}</p>
                <p class="subtitle">{{item.goodsIntro}}</p>
                <span class="price">￥ {{item.sellingPrice}}</span>
              </div>
            </div>
          </template>
          <img class="empty" v-else src="https://s.yezgea02.com/1604041313083/kesrtd.png" alt="搜索">
        </van-list>
      </van-pull-refresh>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { search } from '@/service/good'
const route = useRoute()
const router = useRouter()
const state = reactive({
  keyword: route.query.keyword || '',
  refreshing: false,
  loading: false,
  finished: false,
  productList: [],
  totalPage: 0,
  page: 1,
  orderBy: ''
})
const init = async () => {
  const { categoryId } = route.query
  const { data, data: { list } } = await search({ pageNumber: state.page, goodsCategoryId: categoryId, keyword: state.keyword, orderBy: state.orderBy })
  
  state.productList = state.productList.concat(list)
  state.totalPage = data.totalPage
  state.loading = false;
  if (state.page >= data.totalPage) state.finished = true
}

const goBack = () => {
  router.go(-1)
}

const productDetail = (item) => {
  router.push({ path: `/product/${item.goodsId}` })
}

const getSearch = () => {
  onRefresh()
}

const onLoad = () => {
  if (!state.refreshing && state.page < state.totalPage) {
    state.page = state.page + 1
  }
  if (state.refreshing) {
    state.productList = [];
    state.refreshing = false;
  }
  init()
}

const onRefresh = () => { 
  state.refreshing = true
  state.finished = false
  state.loading = true
  state.page = 1
  onLoad()
}

const changeTab = ({ name }) => {
  console.log('name', name)
  state.orderBy = name
  onRefresh()
}
</script>

<style lang="scss" scoped>
  @use '../common/style/mixin.scss' as *;
  .product-list-content {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 1000;
    background: #fff;
    .category-header {
      @include fj();
      width: 100%;
      height: 50px;
      line-height: 50px;
      padding: 0 15px;
      @include boxSizing();
      font-size: 15px;
      color: #656771;
      z-index: 10000;
      align-items: center;
      .van-icon-arrow-left {
        font-size: 18px;
      }
      .header-search {
        display: flex;
        align-items: center;
        width: 76%;
        height: 20px;
        margin: 10px 0;
        padding: 5px 0;
        color: #232326;
        background: #F7F7F7;
        @include borderRadius(20px);
        .van-icon-search {
          font-size: 12px;
          margin-left: 5px;
        }
        .search-title {
          flex: 1;
          margin-left: 5px;
          font-size: 12px;
          height: 100%;
          width: 100%;
          color: #666;
          background: #F7F7F7;
          border: none;
          outline: none;
          padding-right: 10px;
        }
    }
    .search-btn {
      height: 28px;
      margin: 8px 0;
      line-height: 28px;
      padding: 0 5px;
      color: #fff;
      background: $primary;
      @include borderRadius(5px);
      margin-top: 10px;
    }
  }
}
  .content {
    padding: 0 15px;
    height: calc(100vh - 70px);
    overflow: hidden;
    overflow-y: scroll; 
    margin-top: 78px;
  }
  .product-list-refresh {
    .product-item {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 12px 0;
      border-bottom: 1px solid #dcdcdc;
      img {
        flex-shrink: 0;
        width: 110px;
        height: 110px;
        padding: 0 10px;
        object-fit: cover;
        @include boxSizing();
      }
      .product-info {
        flex: 1;
        min-width: 0;
        padding: 5px 10px 5px 0;
        text-align: left;
        display: flex;
        flex-direction: column;
        justify-content: center;
        @include boxSizing();
        p {
          margin: 0
        }
        .name {
          width: 100%;
          line-height: 22px;
          font-size: 15px;
          font-weight: 500;
          color: #333;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .subtitle {
          width: 100%;
          padding: 6px 0;
          line-height: 18px;
          font-size: 13px;
          color: #999;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .price {
          color: $primary;
          font-size: 16px;
          font-weight: 600;
        }
      }
  }
  .empty {
    display: block;
    width: 150px;
    margin: 50px auto 20px;
  }
}
</style>
