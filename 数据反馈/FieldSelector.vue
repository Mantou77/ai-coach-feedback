<template>
  <div class="field-selector">
    <!-- 触发按钮 -->
    <button
      class="field-selector-btn"
      :class="{ active: isOpen }"
      @click="toggleDropdown"
    >
      <span class="icon">☰</span>
      <span>显示字段</span>
      <span class="arrow">▼</span>
    </button>

    <!-- 遮罩层 -->
    <div
      v-if="isOpen"
      class="field-dropdown-overlay"
      @click="closeDropdown"
    />

    <!-- 下拉面板 -->
    <div v-show="isOpen" class="field-dropdown">
      <div class="field-dropdown-header">
        <span class="field-dropdown-title">显示字段</span>
        <span class="field-dropdown-reset" @click="resetFields">重置</span>
      </div>

      <!-- 学员信息组 -->
      <div class="field-group">
        <div class="field-group-title">学员信息</div>
        <label
          v-for="field in studentFields"
          :key="field.key"
          class="field-option"
          @click.prevent="toggleField(field.key)"
        >
          <input
            type="checkbox"
            :checked="selectedFields.includes(field.key)"
            @click.stop
            @change="toggleField(field.key)"
          />
          <span>{{ field.label }}</span>
          <span v-if="field.default" class="default-tag">默认</span>
        </label>
      </div>

      <!-- 陪练信息组 -->
      <div class="field-group">
        <div class="field-group-title">陪练信息</div>
        <label
          v-for="field in coachFields"
          :key="field.key"
          class="field-option"
          @click.prevent="toggleField(field.key)"
        >
          <input
            type="checkbox"
            :checked="selectedFields.includes(field.key)"
            @click.stop
            @change="toggleField(field.key)"
          />
          <span>{{ field.label }}</span>
          <span v-if="field.default" class="default-tag">默认</span>
        </label>
      </div>

      <!-- 时间信息组 -->
      <div class="field-group">
        <div class="field-group-title">时间信息</div>
        <label
          v-for="field in timeFields"
          :key="field.key"
          class="field-option"
          @click.prevent="toggleField(field.key)"
        >
          <input
            type="checkbox"
            :checked="selectedFields.includes(field.key)"
            @click.stop
            @change="toggleField(field.key)"
          />
          <span>{{ field.label }}</span>
          <span v-if="field.default" class="default-tag">默认</span>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps({
  // 页面类型：'like' 点赞明细 / 'dislike' 点踩明细
  pageType: {
    type: String,
    default: 'like'
  },
  // 存储key，用于localStorage
  storageKey: {
    type: String,
    default: 'feedbackFieldSettings'
  }
})

const emit = defineEmits(['change'])

// 字段配置
const fieldConfig = {
  // 学员信息类
  studentName: { label: '学员名称', group: 'student', default: true },
  email: { label: '邮箱', group: 'student', default: false },
  account: { label: '账号', group: 'student', default: false },
  mobile: { label: '手机号码', group: 'student', default: false },
  department: { label: '部门', group: 'student', default: false },
  employeeNo: { label: '工号', group: 'student', default: false },
  position: { label: '岗位', group: 'student', default: false },
  rank: { label: '职级', group: 'student', default: false },
  tags: { label: '标签', group: 'student', default: false },
  verifyStatus: { label: '验证状态', group: 'student', default: false },
  jobStatus: { label: '在职状态', group: 'student', default: false },
  assessStatus: { label: '考核状态', group: 'student', default: false },
  personCode: { label: '人员编码', group: 'student', default: false },

  // 陪练信息类
  sceneName: { label: '场景名称', group: 'coach', default: true },
  taskType: { label: '任务类型', group: 'coach', default: true },
  feedbackType: { label: '反馈类型', group: 'coach', default: true },
  aiRole: { label: 'AI角色', group: 'coach', default: false },

  // 时间信息类（根据页面类型显示不同文案）
  feedbackTime: {
    label: props.pageType === 'like' ? '点赞时间' : '点踩时间',
    group: 'time',
    default: true
  },

  // 点踩明细特有字段
  questionCategory: { label: '问题类别', group: 'coach', default: false, onlyDislike: true },
  questionDesc: { label: '问题描述', group: 'coach', default: false, onlyDislike: true }
}

// 下拉面板状态
const isOpen = ref(false)

// 选中的字段
const selectedFields = ref([])

// 按分组获取字段
const studentFields = computed(() =>
  Object.entries(fieldConfig)
    .filter(([_, config]) => config.group === 'student')
    .map(([key, config]) => ({ key, ...config }))
)

const coachFields = computed(() =>
  Object.entries(fieldConfig)
    .filter(([_, config]) =>
      config.group === 'coach' &&
      (!config.onlyDislike || props.pageType === 'dislike')
    )
    .map(([key, config]) => ({ key, ...config }))
)

const timeFields = computed(() =>
  Object.entries(fieldConfig)
    .filter(([_, config]) => config.group === 'time')
    .map(([key, config]) => ({ key, ...config }))
)

// 获取默认字段
const getDefaultFields = () =>
  Object.keys(fieldConfig).filter(key =>
    fieldConfig[key].default &&
    (!fieldConfig[key].onlyDislike || props.pageType === 'dislike')
  )

// 初始化
onMounted(() => {
  // 从localStorage读取
  const saved = localStorage.getItem(props.storageKey)
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      // 过滤掉当前页面不支持的字段
      selectedFields.value = parsed.filter(key => fieldConfig[key])
    } catch {
      selectedFields.value = getDefaultFields()
    }
  } else {
    selectedFields.value = getDefaultFields()
  }

  emit('change', selectedFields.value)
})

// 切换下拉面板
const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

// 关闭下拉面板
const closeDropdown = () => {
  isOpen.value = false
}

// 切换字段选择
const toggleField = (fieldKey) => {
  const index = selectedFields.value.indexOf(fieldKey)
  if (index > -1) {
    selectedFields.value.splice(index, 1)
  } else {
    selectedFields.value.push(fieldKey)
  }

  // 保存到localStorage
  localStorage.setItem(props.storageKey, JSON.stringify(selectedFields.value))

  // 触发事件
  emit('change', [...selectedFields.value])
}

// 重置字段
const resetFields = () => {
  selectedFields.value = getDefaultFields()
  localStorage.setItem(props.storageKey, JSON.stringify(selectedFields.value))
  emit('change', [...selectedFields.value])
}

// 暴露方法
defineExpose({
  selectedFields,
  resetFields
})
</script>

<style scoped>
/* 显示字段选择器容器 */
.field-selector {
  position: relative;
  display: inline-block;
}

/* 显示字段按钮 */
.field-selector-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  color: #262626;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.field-selector-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.field-selector-btn.active {
  border-color: #1890ff;
  color: #1890ff;
}

.field-selector-btn .icon {
  font-size: 14px;
}

.field-selector-btn .arrow {
  font-size: 12px;
  transition: transform 0.2s;
}

.field-selector-btn.active .arrow {
  transform: rotate(180deg);
}

/* 下拉面板 */
.field-dropdown {
  position: absolute;
  top: 40px;
  right: 0;
  width: 220px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  z-index: 1000;
  max-height: 480px;
  overflow-y: auto;
}

/* 下拉面板头部 */
.field-dropdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 1;
}

.field-dropdown-title {
  font-size: 14px;
  font-weight: 500;
  color: #262626;
}

.field-dropdown-reset {
  font-size: 12px;
  color: #1890ff;
  cursor: pointer;
  padding: 2px 8px;
  border-radius: 4px;
  transition: background 0.2s;
}

.field-dropdown-reset:hover {
  background: #e6f7ff;
}

/* 字段分组 */
.field-group {
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.field-group:last-child {
  border-bottom: none;
}

.field-group-title {
  font-size: 12px;
  color: #8c8c8c;
  padding: 4px 16px 8px;
  font-weight: 500;
}

/* 字段选项 */
.field-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 14px;
  color: #595959;
  cursor: pointer;
  transition: background 0.2s;
}

.field-option:hover {
  background: #f5f5f5;
}

.field-option input[type="checkbox"] {
  width: 16px;
  height: 16px;
  margin: 0;
  cursor: pointer;
  accent-color: #1890ff;
}

/* 默认字段标记 */
.default-tag {
  font-size: 10px;
  color: #1890ff;
  background: #e6f7ff;
  padding: 2px 6px;
  border-radius: 2px;
  margin-left: auto;
}

/* 遮罩层 */
.field-dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
}
</style>
