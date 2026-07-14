/**
 * 商品分类 - Category.vue 使用
 * 结构: data数组, 每个有 secondLevelCategoryVOS -> thirdLevelCategoryVOS
 */
const baseCategories = [
  {
    categoryId: 15,
    categoryName: '手机数码',
    categoryLevel: 1,
    parentId: 0,
    secondLevelCategoryVOS: [
      {
        categoryId: 20,
        parentId: 15,
        categoryName: '手机通讯',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 47, categoryName: '全面屏手机', parentId: 20, categoryLevel: 3 },
          { categoryId: 48, categoryName: '游戏手机', parentId: 20, categoryLevel: 3 },
          { categoryId: 49, categoryName: '老人机', parentId: 20, categoryLevel: 3 },
          { categoryId: 50, categoryName: '5G手机', parentId: 20, categoryLevel: 3 }
        ]
      },
      {
        categoryId: 21,
        parentId: 15,
        categoryName: '手机配件',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 51, categoryName: '手机壳', parentId: 21, categoryLevel: 3 },
          { categoryId: 52, categoryName: '贴膜', parentId: 21, categoryLevel: 3 },
          { categoryId: 53, categoryName: '数据线', parentId: 21, categoryLevel: 3 }
        ]
      }
    ]
  },
  {
    categoryId: 16,
    categoryName: '电脑办公',
    categoryLevel: 1,
    parentId: 0,
    secondLevelCategoryVOS: [
      {
        categoryId: 22,
        parentId: 16,
        categoryName: '电脑整机',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 54, categoryName: '笔记本', parentId: 22, categoryLevel: 3 },
          { categoryId: 55, categoryName: '台式机', parentId: 22, categoryLevel: 3 },
          { categoryId: 56, categoryName: '一体机', parentId: 22, categoryLevel: 3 }
        ]
      },
      {
        categoryId: 23,
        parentId: 16,
        categoryName: '电脑配件',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 57, categoryName: '显示器', parentId: 23, categoryLevel: 3 },
          { categoryId: 58, categoryName: '键盘鼠标', parentId: 23, categoryLevel: 3 },
          { categoryId: 59, categoryName: 'U盘', parentId: 23, categoryLevel: 3 }
        ]
      }
    ]
  },
  {
    categoryId: 17,
    categoryName: '家用电器',
    categoryLevel: 1,
    parentId: 0,
    secondLevelCategoryVOS: [
      {
        categoryId: 24,
        parentId: 17,
        categoryName: '大家电',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 60, categoryName: '电视', parentId: 24, categoryLevel: 3 },
          { categoryId: 61, categoryName: '空调', parentId: 24, categoryLevel: 3 },
          { categoryId: 62, categoryName: '冰箱', parentId: 24, categoryLevel: 3 }
        ]
      }
    ]
  },
  {
    categoryId: 18,
    categoryName: '服饰箱包',
    categoryLevel: 1,
    parentId: 0,
    secondLevelCategoryVOS: [
      {
        categoryId: 25,
        parentId: 18,
        categoryName: '男装',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 63, categoryName: 'T恤', parentId: 25, categoryLevel: 3 },
          { categoryId: 64, categoryName: '衬衫', parentId: 25, categoryLevel: 3 }
        ]
      }
    ]
  },
  {
    categoryId: 19,
    categoryName: '食品生鲜',
    categoryLevel: 1,
    parentId: 0,
    secondLevelCategoryVOS: [
      {
        categoryId: 26,
        parentId: 19,
        categoryName: '水果蔬菜',
        categoryLevel: 2,
        thirdLevelCategoryVOS: [
          { categoryId: 65, categoryName: '苹果', parentId: 26, categoryLevel: 3 },
          { categoryId: 66, categoryName: '香蕉', parentId: 26, categoryLevel: 3 }
        ]
      }
    ]
  }
]

export const mockCategories = {
  resultCode: 200,
  message: 'SUCCESS',
  data: baseCategories
}