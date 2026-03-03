# AI陪练反馈管理 - 产品需求文档

## 修订记录

| 版本 | 修订日期 | 修订人 | 修订内容 |
|------|----------|--------|----------|
| V1.0 | 2026-02-13 | - | 初始版本 |
| V1.1 | 2026-02-14 | - | 优化列表字段、导出功能、查看详情设计 |

---

## 一、需求背景与目标

### 1.1 需求背景

当前"情景陪练"和"话术陪练"功能已支持学员在训练过程中对AI的具体提问进行"点赞/点踩"反馈，以及对最终训练报告进行整体满意度评价。这些高价值的反馈数据目前仅沉淀在数据库底层。

**长期规划**：计划接入观测平台（如Langsmith）进行专业的反馈数据分析和AI效果监控。

**短期过渡**：由于观测平台接入周期较长（涉及技术对接、数据打通、权限集成等），需要一个过渡方案，在平台内先搭建反馈数据管理功能，支持数据展示、详情查看和导出分析，以满足日常的运营分析需求。

### 1.2 需求目标

1. **数据可视化**：在管理端（B端）搭建反馈数据列表，将学员的点赞/点踩行为表格化展示
2. **问题定位**：支持管理员通过查看反馈详情，快速识别配置不合理的场景或AI表现不佳的Prompt
3. **支持双类型**：同时支持情景陪练和话术陪练的反馈数据展示
4. **过渡衔接**：作为观测平台接入前的过渡方案，数据格式设计需考虑后续迁移的兼容性

---

## 二、需求现状

### 2.1 学员端

V9.44版本已上线AI陪练反馈渠道，支持：
- 对单轮对话进行点赞/点踩
- 对综合报告进行整体评价
- 点踩时选择问题类别并补充描述
- 支持取消误点的反馈

### 2.2 管理端

目前缺少反馈数据展示界面，需要新建。

---

## 三、页面入口与权限

### 3.1 页面入口

**导航路径**：训练 → AI陪练管理 → AI陪练数据

页面结构：
- 在现有AI陪练数据页面的Tab基础上，新增两个Tab：【点赞明细】、【点踩明细】
- 现有Tab：AI陪练概况、团队概况、人员概况、学员详情
- 完整Tab顺序：AI陪练概况 | 团队概况 | 人员概况 | 学员详情 | 点赞明细 | 点踩明细
- 默认展示：点赞明细（点击该Tab时）

### 3.2 权限控制

权限与现有"AI陪练数据"页面保持一致，复用原有权限点，不做额外细分：
- 拥有AI陪练数据查看权限的用户，可同时查看点赞明细和点踩明细
- 拥有AI陪练数据导出权限的用户，可同时导出反馈数据

---

## 四、点赞明细页

### 4.1 页面概述

展示所有学员对AI陪练的点赞记录，支持多维度筛选和详情查看。

### 4.2 筛选器设计

| 筛选条件 | 类型 | 选项/说明 | 默认值 |
|----------|------|-----------|--------|
| 成员 | 文本搜索 | 支持模糊搜索姓名、手机号码、工号、账号 | 空 |
| 部门 | 部门选择器 | 支持多选，默认全部 | 全部 |
| 在职状态 | 下拉单选 | 全部 / 在职 / 离职 | 全部 |
| 场景名称 | 文本搜索 | 支持模糊搜索场景/话术名称 | 空 |
| 任务类型 | 下拉单选 | 全部 / 情景陪练 / 话术陪练 | 全部 |
| 反馈类型 | 下拉单选 | 全部 / 单轮对话 / 综合报告 | 全部 |
| 点赞时间 | 日期范围 | 开始日期 - 结束日期 | 全部（不限制）|

**操作按钮**：
- 【查询】- 根据当前筛选条件刷新列表
- 【重置】- 清空所有筛选条件，恢复默认值
- 【导出】- 导出当前筛选后的全部数据（包含单轮对话和综合报告两个Sheet）
- 【显示字段】- 点击展开下拉面板，配置列表展示字段

### 4.3 原型图

基于AI陪练数据页面，在原有Tab（AI陪练概况、团队概况、人员概况、学员详情）基础上，新增【点赞明细】和【点踩明细】Tab。

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; background: #f5f7fa; }

        /* 整体布局 */
        .layout { display: flex; min-height: 100vh; }

        /* 左侧导航 */
        .sidebar {
            width: 200px; background: #001529; color: #fff; flex-shrink: 0;
            display: flex; flex-direction: column;
        }
        .sidebar-header {
            padding: 16px; font-size: 16px; font-weight: 600;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            display: flex; align-items: center; gap: 8px;
        }
        .sidebar-logo {
            width: 24px; height: 24px; background: #1890ff;
            border-radius: 4px; display: flex; align-items: center;
            justify-content: center; font-size: 14px;
        }
        .nav-menu { padding: 8px 0; flex: 1; overflow-y: auto; }
        .nav-section { margin-bottom: 4px; }
        .nav-section-header {
            padding: 12px 16px; color: rgba(255,255,255,0.85);
            cursor: pointer; font-size: 14px;
            display: flex; align-items: center; justify-content: space-between;
        }
        .nav-section-header:hover { color: #fff; }
        .nav-section-title {
            display: flex; align-items: center; gap: 8px;
        }
        .nav-arrow { font-size: 12px; color: rgba(255,255,255,0.45); }
        .nav-item {
            padding: 10px 16px 10px 40px; color: rgba(255,255,255,0.65);
            cursor: pointer; font-size: 14px;
            display: flex; align-items: center; justify-content: space-between;
        }
        .nav-item:hover { color: #fff; background: rgba(255,255,255,0.05); }
        .nav-item.active {
            color: #fff; background: #1890ff;
        }
        .nav-tag-new {
            background: #ff4d4f; color: #fff; font-size: 10px;
            padding: 2px 6px; border-radius: 2px;
        }

        /* 主内容区 */
        .main { flex: 1; display: flex; flex-direction: column; }

        /* 顶部面包屑 */
        .breadcrumb {
            padding: 16px 24px; background: #fff; border-bottom: 1px solid #e8e8e8;
            font-size: 14px; color: #595959;
        }
        .breadcrumb span { color: #262626; }

        /* 页面内容 */
        .content { padding: 24px; flex: 1; }

        /* 一级Tab */
        .primary-tabs {
            display: flex; background: #fff; border-bottom: 1px solid #e8e8e8;
            padding: 0 24px;
        }
        .primary-tab {
            padding: 14px 24px; cursor: pointer; color: #595959; font-size: 14px;
            position: relative; border: none; background: none;
        }
        .primary-tab.active { color: #1890ff; font-weight: 500; }
        .primary-tab.active::after {
            content: ''; position: absolute; bottom: 0; left: 0; right: 0;
            height: 2px; background: #1890ff;
        }
        .primary-tab:hover { color: #1890ff; }

        /* 筛选器区域 */
        .filter-section {
            padding: 20px 24px; background: #fff; margin-top: 16px;
            border-radius: 4px;
        }
        .filter-row { display: flex; gap: 24px; margin-bottom: 16px; flex-wrap: wrap; }
        .filter-row:last-child { margin-bottom: 0; align-items: center; }
        .filter-item { display: flex; align-items: center; gap: 8px; }
        .filter-label { font-size: 14px; color: #262626; white-space: nowrap; }
        .filter-input, .filter-select {
            width: 180px; height: 32px; border: 1px solid #d9d9d9; border-radius: 4px;
            padding: 0 12px; font-size: 14px; color: #262626; background: #fff;
        }
        .filter-input:focus, .filter-select:focus { outline: none; border-color: #1890ff; }
        .date-range { display: flex; align-items: center; gap: 8px; }
        .date-input { width: 140px; }

        /* 按钮 */
        .btn { height: 32px; padding: 0 16px; border-radius: 4px; font-size: 14px; cursor: pointer; border: none; }
        .btn-primary { background: #1890ff; color: #fff; }
        .btn-primary:hover { background: #40a9ff; }
        .btn-default { background: #fff; color: #262626; border: 1px solid #d9d9d9; }
        .btn-default:hover { border-color: #1890ff; color: #1890ff; }
        .filter-actions { display: flex; gap: 8px; margin-left: auto; }

        /* 显示字段下拉面板 */
        .field-selector {
            position: relative;
        }
        .field-dropdown {
            position: absolute; top: 40px; right: 0; width: 220px;
            background: #fff; border: 1px solid #e8e8e8; border-radius: 4px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 100;
            padding: 12px 0; max-height: 400px; overflow-y: auto;
        }
        .field-dropdown-header {
            display: flex; justify-content: space-between; align-items: center;
            padding: 0 16px 12px; border-bottom: 1px solid #f0f0f0;
            margin-bottom: 8px;
        }
        .field-dropdown-title { font-size: 14px; font-weight: 500; color: #262626; }
        .field-dropdown-reset { font-size: 12px; color: #1890ff; cursor: pointer; }
        .field-option {
            display: flex; align-items: center; gap: 8px;
            padding: 8px 16px; font-size: 14px; color: #595959; cursor: pointer;
        }
        .field-option:hover { background: #f5f5f5; }
        .field-option input[type="checkbox"] { cursor: pointer; }
        .field-option.disabled { color: #bfbfbf; cursor: not-allowed; }

        /* 表格区域 */
        .table-section {
            background: #fff; margin-top: 16px; border-radius: 4px; padding: 0 24px 24px;
        }
        .table-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; }
        .table-info { font-size: 14px; color: #595959; }
        .table-info span { color: #1890ff; font-weight: 500; }
        .table-actions { display: flex; gap: 8px; }

        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        thead { background: #fafafa; }
        th { padding: 12px 16px; text-align: left; font-weight: 500; color: #262626; border-bottom: 1px solid #e8e8e8; }
        td { padding: 16px; color: #595959; border-bottom: 1px solid #f0f0f0; }
        tr:hover { background: #fafafa; }

        /* 标签样式 */
        .tag { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
        .tag-like { background: #f6ffed; color: #52c41a; border: 1px solid #b7eb8f; }
        .tag-dislike { background: #fff1f0; color: #ff4d4f; border: 1px solid #ffa39e; }
        .tag-type { background: #e6f7ff; color: #1890ff; border: 1px solid #91d5ff; }

        /* 操作链接 */
        .link { color: #1890ff; cursor: pointer; }
        .link:hover { text-decoration: underline; }

        /* 分页 */
        .pagination { display: flex; justify-content: flex-end; align-items: center; gap: 8px; padding: 16px 0; }
        .page-btn { min-width: 32px; height: 32px; padding: 0 8px; border: 1px solid #d9d9d9; background: #fff; border-radius: 4px; cursor: pointer; }
        .page-btn.active { background: #1890ff; color: #fff; border-color: #1890ff; }
        .page-btn:disabled { cursor: not-allowed; color: #d9d9d9; }
        .page-size { height: 32px; border: 1px solid #d9d9d9; border-radius: 4px; padding: 0 8px; }
    </style>
</head>
<body>
    <div class="layout">
        <!-- 左侧导航 -->
        <div class="sidebar">
            <div class="sidebar-header">
                <span class="sidebar-logo">企</span>
                <span>企掌道</span>
            </div>
            <div class="nav-menu">
                <!-- AI陪练管理 - 展开 -->
                <div class="nav-section">
                    <div class="nav-section-header">
                        <span class="nav-section-title">
                            <span>📊</span>AI陪练管理
                        </span>
                        <span class="nav-arrow">▼</span>
                    </div>
                    <div class="nav-item">
                        <span>AI陪练任务</span>
                        <span class="nav-tag-new">new</span>
                    </div>
                    <div class="nav-item active">
                        <span>AI陪练数据</span>
                        <span class="nav-tag-new">new</span>
                    </div>
                </div>
                <!-- AI陪练资源 - 收起 -->
                <div class="nav-section">
                    <div class="nav-section-header">
                        <span class="nav-section-title">
                            <span>📁</span>AI陪练资源
                        </span>
                        <span class="nav-arrow">▶</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 主内容 -->
        <div class="main">
            <!-- 面包屑 -->
            <div class="breadcrumb">
                训练工具 / AI陪练管理 / AI陪练数据
            </div>

            <div class="content">
                <!-- 一级Tab -->
                <div class="primary-tabs">
                    <div class="primary-tab">AI陪练概况</div>
                    <div class="primary-tab">团队概况</div>
                    <div class="primary-tab">人员概况</div>
                    <div class="primary-tab">学员详情</div>
                    <div class="primary-tab active">点赞明细</div>
                    <div class="primary-tab">点踩明细</div>
                </div>

                <!-- 筛选器 -->
                <div class="filter-section">
                    <div class="filter-row">
                        <div class="filter-item">
                            <span class="filter-label">成员</span>
                            <input type="text" class="filter-input" placeholder="姓名/手机号/工号/账号" style="width: 200px;">
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">部门</span>
                            <select class="filter-select">
                                <option>请选择</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">在职状态</span>
                            <select class="filter-select">
                                <option>全部</option>
                                <option>在职</option>
                                <option>离职</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">场景名称</span>
                            <input type="text" class="filter-input" placeholder="请输入场景/话术名称">
                        </div>
                    </div>
                    <div class="filter-row">
                        <div class="filter-item">
                            <span class="filter-label">任务类型</span>
                            <select class="filter-select">
                                <option>全部</option>
                                <option>情景陪练</option>
                                <option>话术陪练</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">反馈类型</span>
                            <select class="filter-select">
                                <option>全部</option>
                                <option>单轮对话</option>
                                <option>综合报告</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">点赞时间</span>
                            <div class="date-range">
                                <input type="text" class="filter-input date-input" placeholder="开始日期">
                                <span>至</span>
                                <input type="text" class="filter-input date-input" placeholder="结束日期">
                            </div>
                        </div>
                        <div class="filter-actions">
                            <button class="btn btn-default">重置</button>
                            <button class="btn btn-primary">查询</button>
                        </div>
                    </div>
                </div>

                <!-- 表格 -->
                <div class="table-section">
                    <div class="table-toolbar">
                        <div class="table-info">共 <span>128</span> 条记录</div>
                        <div class="table-actions">
                            <button class="btn btn-default">导出</button>
                            <div class="field-selector">
                                <button class="btn btn-default" style="padding: 0 8px;">⚙️</button>
                                <!-- 显示字段下拉面板 -->
                                <div class="field-dropdown" style="display: none;">
                                    <div class="field-dropdown-header">
                                        <span class="field-dropdown-title">显示字段</span>
                                        <span class="field-dropdown-reset">重置</span>
                                    </div>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 学员名称
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 场景名称
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 任务类型
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 反馈类型
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 点赞时间
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 邮箱
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 账号
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> 手机号码
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> 部门
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 工号
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 岗位
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 职级
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 标签
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 验证状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 在职状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 考核状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 人员编码
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> AI角色
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>学员名称</th>
                                <th>手机号码</th>
                                <th>部门</th>
                                <th>AI角色</th>
                                <th>场景名称</th>
                                <th>任务类型</th>
                                <th>反馈类型</th>
                                <th>点赞时间 ↓</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>张三</td>
                                <td>138****1234</td>
                                <td>北京分公司-销售一部</td>
                                <td>犹豫型客户</td>
                                <td>保险销售-异议处理</td>
                                <td><span class="tag tag-type">情景陪练</span></td>
                                <td>单轮对话</td>
                                <td>2026-02-13 14:32:18</td>
                                <td><span class="link">查看详情</span></td>
                            </tr>
                            <tr>
                                <td>李四</td>
                                <td>139****5678</td>
                                <td>上海分公司-销售二部</td>
                                <td>-</td>
                                <td>开场白话术训练</td>
                                <td><span class="tag tag-type">话术陪练</span></td>
                                <td>综合报告</td>
                                <td>2026-02-13 13:15:42</td>
                                <td><span class="link">查看详情</span></td>
                            </tr>
                        </tbody>
                    </table>

                    <!-- 分页 -->
                    <div class="pagination">
                        <select class="page-size">
                            <option>10条/页</option>
                            <option>20条/页</option>
                            <option>50条/页</option>
                        </select>
                        <button class="page-btn" disabled>&lt;</button>
                        <button class="page-btn active">1</button>
                        <button class="page-btn">2</button>
                        <button class="page-btn">3</button>
                        <button class="page-btn">&gt;</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

### 4.4 可配置字段说明

列表支持字段自定义显示，以下字段可供选择：

| 字段 | 说明 | 默认显示 |
|------|------|----------|
| 学员名称 | 反馈人姓名 | ✅ 是 |
| 邮箱 | 反馈人邮箱 | ❌ 否 |
| 账号 | 反馈人账号 | ❌ 否 |
| 手机号码 | 反馈人手机号（脱敏显示） | ❌ 否 |
| 部门 | 反馈人所属部门 | ❌ 否 |
| 工号 | 反馈人工号 | ❌ 否 |
| 岗位 | 反馈人岗位 | ❌ 否 |
| 职级 | 反馈人职级 | ❌ 否 |
| 标签 | 反馈人标签 | ❌ 否 |
| 验证状态 | 账号验证状态 | ❌ 否 |
| 在职状态 | 在职/离职状态 | ❌ 否 |
| 考核状态 | 培训考核状态 | ❌ 否 |
| 人员编码 | 系统人员编码 | ❌ 否 |
| 场景名称 | 陪练场景/话术名称 | ✅ 是 |
| 任务类型 | 情景陪练 / 话术陪练 | ✅ 是 |
| 反馈类型 | 单轮对话 / 综合报告 | ✅ 是 |
| AI角色 | 情景陪练显示客户角色，话术陪练显示"-" | ❌ 否 |
| 点赞时间 | 学员点击点赞的时间，精确到秒，默认按时间倒序排列 | ✅ 是 |
| 操作 | 【查看详情】按钮，点击打开右侧滑出页面 | ✅ 是（固定） |

**注**：
- 列表中不展示具体对话/报告内容，仅展示基础信息，详细内容在【查看详情】中查看
- 默认显示的字段不可取消勾选
- 用户偏好保存在本地，刷新页面后保持

---

## 五、点踩明细页

### 5.1 页面概述

展示所有学员对AI陪练的点踩记录，支持多维度筛选和详情查看。与点赞明细页结构一致，但表格字段有所差异。

### 5.2 筛选器设计

| 筛选条件 | 类型 | 选项/说明 | 默认值 |
|----------|------|-----------|--------|
| 成员 | 文本搜索 | 支持模糊搜索姓名、手机号码、工号、账号 | 空 |
| 部门 | 部门选择器 | 支持多选，默认全部 | 全部 |
| 在职状态 | 下拉单选 | 全部 / 在职 / 离职 | 全部 |
| 场景名称 | 文本搜索 | 支持模糊搜索场景/话术名称 | 空 |
| 任务类型 | 下拉单选 | 全部 / 情景陪练 / 话术陪练 | 全部 |
| 反馈类型 | 下拉单选 | 全部 / 单轮对话 / 综合报告 | 全部 |
| 问题类别 | 下拉多选 | **联动选项**（见下方）| 全部 |
| 点踩时间 | 日期范围 | 开始日期 - 结束日期 | 全部（不限制）|

**操作按钮**：
- 【查询】- 根据当前筛选条件刷新列表
- 【重置】- 清空所有筛选条件，恢复默认值
- 【导出】- 导出当前筛选后的全部数据（包含单轮对话和综合报告两个Sheet）
- 【显示字段】- 点击展开下拉面板，配置列表展示字段

**问题类别联动逻辑**：

| 任务类型 | 反馈类型 | 问题类别选项 |
|----------|----------|--------------|
| 情景陪练 | 单轮对话 | 录音/转写异常、回复错误/不自然、其它 |
| 情景陪练 | 综合报告 | 评分不准确、分析不专业、其他 |
| 话术陪练 | 单轮对话 | 评分不佳、功能问题、其他 |

### 5.3 原型图

同点赞明细页结构，基于AI陪练数据页面，一级Tab选中【点踩明细】。表格在点赞明细基础上增加"问题类别"和"问题描述"列，同时包含【显示字段】设置按钮。

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; background: #f5f7fa; }

        /* 整体布局 */
        .layout { display: flex; min-height: 100vh; }

        /* 左侧导航 */
        .sidebar {
            width: 200px; background: #001529; color: #fff; flex-shrink: 0;
            display: flex; flex-direction: column;
        }
        .sidebar-header {
            padding: 16px; font-size: 16px; font-weight: 600;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            display: flex; align-items: center; gap: 8px;
        }
        .sidebar-logo {
            width: 24px; height: 24px; background: #1890ff;
            border-radius: 4px; display: flex; align-items: center;
            justify-content: center; font-size: 14px;
        }
        .nav-menu { padding: 8px 0; flex: 1; overflow-y: auto; }
        .nav-section { margin-bottom: 4px; }
        .nav-section-header {
            padding: 12px 16px; color: rgba(255,255,255,0.85);
            cursor: pointer; font-size: 14px;
            display: flex; align-items: center; justify-content: space-between;
        }
        .nav-section-header:hover { color: #fff; }
        .nav-section-title {
            display: flex; align-items: center; gap: 8px;
        }
        .nav-arrow { font-size: 12px; color: rgba(255,255,255,0.45); }
        .nav-item {
            padding: 10px 16px 10px 40px; color: rgba(255,255,255,0.65);
            cursor: pointer; font-size: 14px;
            display: flex; align-items: center; justify-content: space-between;
        }
        .nav-item:hover { color: #fff; background: rgba(255,255,255,0.05); }
        .nav-item.active {
            color: #fff; background: #1890ff;
        }
        .nav-tag-new {
            background: #ff4d4f; color: #fff; font-size: 10px;
            padding: 2px 6px; border-radius: 2px;
        }

        /* 主内容区 */
        .main { flex: 1; display: flex; flex-direction: column; }

        /* 顶部面包屑 */
        .breadcrumb {
            padding: 16px 24px; background: #fff; border-bottom: 1px solid #e8e8e8;
            font-size: 14px; color: #595959;
        }
        .breadcrumb span { color: #262626; }

        /* 页面内容 */
        .content { padding: 24px; flex: 1; }

        /* 一级Tab */
        .primary-tabs {
            display: flex; background: #fff; border-bottom: 1px solid #e8e8e8;
            padding: 0 24px;
        }
        .primary-tab {
            padding: 14px 24px; cursor: pointer; color: #595959; font-size: 14px;
            position: relative; border: none; background: none;
        }
        .primary-tab.active { color: #1890ff; font-weight: 500; }
        .primary-tab.active::after {
            content: ''; position: absolute; bottom: 0; left: 0; right: 0;
            height: 2px; background: #1890ff;
        }
        .primary-tab:hover { color: #1890ff; }

        /* 筛选器区域 */
        .filter-section {
            padding: 20px 24px; background: #fff; margin-top: 16px;
            border-radius: 4px;
        }
        .filter-row { display: flex; gap: 24px; margin-bottom: 16px; flex-wrap: wrap; }
        .filter-row:last-child { margin-bottom: 0; align-items: center; }
        .filter-item { display: flex; align-items: center; gap: 8px; }
        .filter-label { font-size: 14px; color: #262626; white-space: nowrap; }
        .filter-input, .filter-select {
            width: 180px; height: 32px; border: 1px solid #d9d9d9; border-radius: 4px;
            padding: 0 12px; font-size: 14px; color: #262626; background: #fff;
        }
        .filter-select[multiple] { height: auto; min-height: 32px; }
        .date-range { display: flex; align-items: center; gap: 8px; }
        .date-input { width: 140px; }

        /* 按钮 */
        .btn { height: 32px; padding: 0 16px; border-radius: 4px; font-size: 14px; cursor: pointer; border: none; }
        .btn-primary { background: #1890ff; color: #fff; }
        .btn-primary:hover { background: #40a9ff; }
        .btn-default { background: #fff; color: #262626; border: 1px solid #d9d9d9; }
        .btn-default:hover { border-color: #1890ff; color: #1890ff; }
        .filter-actions { display: flex; gap: 8px; margin-left: auto; }

        /* 表格区域 */
        .table-section {
            background: #fff; margin-top: 16px; border-radius: 4px; padding: 0 24px 24px;
        }
        .table-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; }
        .table-info { font-size: 14px; color: #595959; }
        .table-info span { color: #1890ff; font-weight: 500; }

        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        thead { background: #fafafa; }
        th { padding: 12px 16px; text-align: left; font-weight: 500; color: #262626; border-bottom: 1px solid #e8e8e8; }
        td { padding: 16px; color: #595959; border-bottom: 1px solid #f0f0f0; }
        tr:hover { background: #fafafa; }

        /* 标签样式 */
        .tag { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
        .tag-like { background: #f6ffed; color: #52c41a; border: 1px solid #b7eb8f; }
        .tag-dislike { background: #fff1f0; color: #ff4d4f; border: 1px solid #ffa39e; }
        .tag-type { background: #e6f7ff; color: #1890ff; border: 1px solid #91d5ff; }
        .tag-category { background: #fff7e6; color: #fa8c16; border: 1px solid #ffd591; }

        /* 操作链接 */
        .link { color: #1890ff; cursor: pointer; }
        .link:hover { text-decoration: underline; }

        /* 分页 */
        .pagination { display: flex; justify-content: flex-end; align-items: center; gap: 8px; padding: 16px 0; }
        .page-btn { min-width: 32px; height: 32px; padding: 0 8px; border: 1px solid #d9d9d9; background: #fff; border-radius: 4px; cursor: pointer; }
        .page-btn.active { background: #1890ff; color: #fff; border-color: #1890ff; }
        .page-btn:disabled { cursor: not-allowed; color: #d9d9d9; }
        .page-size { height: 32px; border: 1px solid #d9d9d9; border-radius: 4px; padding: 0 8px; }

        .desc-text { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .desc-text:hover { cursor: help; }

        /* 显示字段下拉面板 */
        .field-selector { position: relative; }
        .field-dropdown {
            position: absolute; top: 40px; right: 0; width: 220px;
            background: #fff; border: 1px solid #e8e8e8; border-radius: 4px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 100;
            padding: 12px 0; max-height: 400px; overflow-y: auto;
        }
        .field-dropdown-header {
            display: flex; justify-content: space-between; align-items: center;
            padding: 0 16px 12px; border-bottom: 1px solid #f0f0f0;
            margin-bottom: 8px;
        }
        .field-dropdown-title { font-size: 14px; font-weight: 500; color: #262626; }
        .field-dropdown-reset { font-size: 12px; color: #1890ff; cursor: pointer; }
        .field-option {
            display: flex; align-items: center; gap: 8px;
            padding: 8px 16px; font-size: 14px; color: #595959; cursor: pointer;
        }
        .field-option:hover { background: #f5f5f5; }
        .field-option input[type="checkbox"] { cursor: pointer; }
        .field-option.disabled { color: #bfbfbf; cursor: not-allowed; }
    </style>
</head>
<body>
    <div class="layout">
        <!-- 左侧导航 -->
        <div class="sidebar">
            <div class="sidebar-header">
                <span class="sidebar-logo">企</span>
                <span>企掌道</span>
            </div>
            <div class="nav-menu">
                <!-- AI陪练管理 - 展开 -->
                <div class="nav-section">
                    <div class="nav-section-header">
                        <span class="nav-section-title">
                            <span>📊</span>AI陪练管理
                        </span>
                        <span class="nav-arrow">▼</span>
                    </div>
                    <div class="nav-item">
                        <span>AI陪练任务</span>
                        <span class="nav-tag-new">new</span>
                    </div>
                    <div class="nav-item active">
                        <span>AI陪练数据</span>
                        <span class="nav-tag-new">new</span>
                    </div>
                </div>
                <!-- AI陪练资源 - 收起 -->
                <div class="nav-section">
                    <div class="nav-section-header">
                        <span class="nav-section-title">
                            <span>📁</span>AI陪练资源
                        </span>
                        <span class="nav-arrow">▶</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 主内容 -->
        <div class="main">
            <!-- 面包屑 -->
            <div class="breadcrumb">
                训练工具 / AI陪练管理 / AI陪练数据
            </div>

            <div class="content">
                <!-- 一级Tab -->
                <div class="primary-tabs">
                    <div class="primary-tab">AI陪练概况</div>
                    <div class="primary-tab">团队概况</div>
                    <div class="primary-tab">人员概况</div>
                    <div class="primary-tab">学员详情</div>
                    <div class="primary-tab">点赞明细</div>
                    <div class="primary-tab active">点踩明细</div>
                </div>

                <!-- 筛选器 -->
                <div class="filter-section">
                    <div class="filter-row">
                        <div class="filter-item">
                            <span class="filter-label">陪练类型</span>
                            <select class="filter-select" id="coachType">
                                <option>全部</option>
                                <option>情景陪练</option>
                                <option>话术陪练</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">反馈对象</span>
                            <select class="filter-select" id="feedbackTarget">
                                <option>全部</option>
                                <option>单轮对话</option>
                                <option>综合报告</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">问题类别</span>
                            <select class="filter-select" multiple size="1">
                                <option>全部</option>
                                <option>录音/转写异常</option>
                                <option>回复错误/不自然</option>
                                <option>其它</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">场景/话术名称</span>
                            <input type="text" class="filter-input" placeholder="请输入名称">
                        </div>
                    </div>
                    <div class="filter-row">
                        <div class="filter-item">
                            <span class="filter-label">成员</span>
                            <input type="text" class="filter-input" placeholder="请输入姓名/手机号/工号/账号">
                        </div>
                        <div class="filter-item">
                            <span class="filter-label">点踩时间</span>
                            <div class="date-range">
                                <input type="text" class="filter-input date-input" placeholder="开始日期">
                                <span>至</span>
                                <input type="text" class="filter-input date-input" placeholder="结束日期">
                            </div>
                        </div>
                        <div class="filter-actions">
                            <button class="btn btn-default">重置</button>
                            <button class="btn btn-primary">查询</button>
                            <button class="btn btn-default">导出</button>
                        </div>
                    </div>
                </div>

                <!-- 表格 -->
                <div class="table-section">
                    <div class="table-toolbar">
                        <div class="table-info">共 <span>32</span> 条记录</div>
                        <div class="table-actions">
                            <button class="btn btn-default">导出</button>
                            <div class="field-selector">
                                <button class="btn btn-default" style="padding: 0 8px;">⚙️</button>
                                <!-- 显示字段下拉面板 -->
                                <div class="field-dropdown" style="display: none;">
                                    <div class="field-dropdown-header">
                                        <span class="field-dropdown-title">显示字段</span>
                                        <span class="field-dropdown-reset">重置</span>
                                    </div>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 学员名称
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 场景名称
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 任务类型
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 反馈类型
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 问题类别
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 问题描述
                                    </label>
                                    <label class="field-option disabled">
                                        <input type="checkbox" checked disabled> 点踩时间
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 邮箱
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 账号
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> 手机号码
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> 部门
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 工号
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 岗位
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 职级
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 标签
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 验证状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 在职状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 考核状态
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox"> 人员编码
                                    </label>
                                    <label class="field-option">
                                        <input type="checkbox" checked> AI角色
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>陪练名称</th>
                                <th>陪练类型</th>
                                <th>反馈对象</th>
                                <th>AI角色</th>
                                <th>问题类别</th>
                                <th>问题描述</th>
                                <th>学员名称</th>
                                <th>账号</th>
                                <th>部门</th>
                                <th>点踩时间 ↓</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>保险销售-异议处理</td>
                                <td><span class="tag tag-type">情景陪练</span></td>
                                <td>单轮对话</td>
                                <td>犹豫型客户</td>
                                <td><span class="tag tag-category">回复错误/不自然</span></td>
                                <td><div class="desc-text" title="AI回复的内容与保险产品的实际条款不符，存在误导性">AI回复的内容与保险产品的实际条款不符...</div></td>
                                <td>张三</td>
                                <td>S12345</td>
                                <td>北京分公司-销售一部</td>
                                <td>2026-02-13 15:22:08</td>
                                <td><span class="link">查看详情</span></td>
                            </tr>
                            <tr>
                                <td>开场白话术训练</td>
                                <td><span class="tag tag-type">话术陪练</span></td>
                                <td>单轮对话</td>
                                <td>-</td>
                                <td><span class="tag tag-category">评分不佳</span></td>
                                <td><div class="desc-text" title="我认为我的回答已经包含了要点，但评分很低">我认为我的回答已经包含了要点...</div></td>
                                <td>李四</td>
                                <td>S12346</td>
                                <td>上海分公司-销售二部</td>
                                <td>2026-02-13 14:18:33</td>
                                <td><span class="link">查看详情</span></td>
                            </tr>
                            <tr>
                                <td>基金定投推广</td>
                                <td><span class="tag tag-type">情景陪练</span></td>
                                <td>综合报告</td>
                                <td>-</td>
                                <td><span class="tag tag-category">分析不专业</span></td>
                                <td><div class="desc-text" title="报告中的能力分析过于笼统，没有针对性建议">报告中的能力分析过于笼统...</div></td>
                                <td>王五</td>
                                <td>S12347</td>
                                <td>广州分公司-销售一部</td>
                                <td>2026-02-13 12:05:17</td>
                                <td><span class="link">查看详情</span></td>
                            </tr>
                        </tbody>
                    </table>

                    <!-- 分页 -->
                    <div class="pagination">
                        <select class="page-size">
                            <option>10条/页</option>
                            <option>20条/页</option>
                            <option>50条/页</option>
                        </select>
                        <button class="page-btn" disabled>&lt;</button>
                        <button class="page-btn active">1</button>
                        <button class="page-btn">2</button>
                        <button class="page-btn">3</button>
                        <button class="page-btn">&gt;</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

### 5.4 可配置字段说明

列表支持字段自定义显示，点击【显示字段】按钮展开下拉面板配置列表展示字段。

以下字段可供选择：

| 字段 | 说明 | 默认显示 |
|------|------|----------|
| 学员名称 | 反馈人姓名 | ✅ 是 |
| 邮箱 | 反馈人邮箱 | ❌ 否 |
| 账号 | 反馈人账号 | ❌ 否 |
| 手机号码 | 反馈人手机号（脱敏显示） | ❌ 否 |
| 部门 | 反馈人所属部门 | ❌ 否 |
| 工号 | 反馈人工号 | ❌ 否 |
| 岗位 | 反馈人岗位 | ❌ 否 |
| 职级 | 反馈人职级 | ❌ 否 |
| 标签 | 反馈人标签 | ❌ 否 |
| 验证状态 | 账号验证状态 | ❌ 否 |
| 在职状态 | 在职/离职状态 | ❌ 否 |
| 考核状态 | 培训考核状态 | ❌ 否 |
| 人员编码 | 系统人员编码 | ❌ 否 |
| 场景名称 | 陪练场景/话术名称 | ✅ 是 |
| 任务类型 | 情景陪练 / 话术陪练 | ✅ 是 |
| 反馈类型 | 单轮对话 / 综合报告 | ✅ 是 |
| AI角色 | 情景陪练显示客户角色，话术陪练显示"-" | ❌ 否 |
| 问题类别 | 根据任务类型和反馈类型联动显示对应的问题类别 | ✅ 是 |
| 问题描述 | 学员补充的描述，超长截断，hover显示完整内容 | ✅ 是 |
| 点踩时间 | 学员点击点踩的时间，精确到秒，默认按时间倒序排列 | ✅ 是 |
| 操作 | 【查看详情】按钮，点击打开右侧滑出页面 | ✅ 是（固定） |

**问题类别显示规则**：
- 情景陪练+单轮对话：录音/转写异常、回复错误/不自然、其它
- 情景陪练+综合报告：评分不准确、分析不专业、其他
- 话术陪练+单轮对话：评分不佳、功能问题、其他

---

## 六、查看详情页面

### 6.1 整体说明

点击【查看详情】后，从页面右侧滑出详情页，宽度建议800px。

根据**任务类型 × 反馈类型**组合，详情页分为三种设计：

| 组合 | 详情页设计参考 |
|------|----------------|
| 情景陪练 + 单轮对话 | 参考"知识助手-点踩查看详情"设计，展示反馈的对话轮次 |
| 情景陪练 + 综合报告 | 参考平台"情景陪练-综合报告"设计，下方加问题反馈区 |
| 话术陪练 + 单轮对话 | 参照移动端"话术陪练详情页"设计，以完整报告形式展示 |
| 话术陪练 + 综合报告 | 同"情景陪练-综合报告"设计（去掉AI角色展示） |

### 6.2 情景陪练 - 单轮对话反馈详情

参照"知识助手-点踩查看详情"样式设计，右侧滑出抽屉展示被反馈的那一轮对话详情。

**设计说明**：
- 仅展示被点踩/点赞的那一轮对话（不需要Tab切换）
- AI发言被点踩时红色边框高亮，被点赞时绿色边框高亮
- 底部显示问题反馈区（仅点踩时展示）

**页面结构**：
1. **头部**：学员名称-陪练场景名称
2. **对话区**：显示AI角色头像、AI发言（高亮）、学员回复
3. **反馈标记**：点踩显示👎红色标记，点赞显示👍绿色标记
4. **问题反馈区**（底部固定）：问题类型、问题描述

### 6.3 情景陪练 - 综合报告反馈详情

参考平台"情景陪练-综合报告"设计，保持原有综合报告的内容和样式不变，在下方添加问题反馈区域（点踩时展示）。

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; background: rgba(0,0,0,0.45); height: 100vh; }

        .drawer-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; }
        .drawer {
            position: fixed; top: 0; right: 0; width: 800px; height: 100%;
            background: #fff; box-shadow: -4px 0 16px rgba(0,0,0,0.15);
            display: flex; flex-direction: column;
        }

        .drawer-header {
            padding: 16px 24px; border-bottom: 1px solid #e8e8e8;
            display: flex; justify-content: space-between; align-items: center;
        }
        .drawer-title { font-size: 16px; font-weight: 600; color: #262626; }
        .close-btn { font-size: 20px; color: #8c8c8c; cursor: pointer; }

        .drawer-body { flex: 1; overflow-y: auto; background: #f5f7fa; }

        /* 综合报告内容区 */
        .report-container { margin: 16px; background: #fff; border-radius: 8px; overflow: hidden; }

        /* 报告头部 */
        .report-header { padding: 20px 24px; border-bottom: 1px solid #f0f0f0; }
        .report-header-top {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 20px;
        }
        .report-user-info { display: flex; align-items: center; gap: 12px; }
        .report-user-avatar {
            width: 40px; height: 40px; border-radius: 50%; background: #1890ff;
            display: flex; align-items: center; justify-content: center;
            color: #fff; font-size: 14px;
        }
        .report-user-name { font-size: 16px; font-weight: 500; color: #262626; }
        .feedback-badge {
            display: inline-flex; align-items: center; gap: 4px;
            background: #52c41a; color: #fff; font-size: 12px; padding: 4px 12px;
            border-radius: 4px;
        }
        .feedback-badge.dislike { background: #ff4d4f; }

        /* 整体表现数据 */
        .overall-performance {
            display: flex; gap: 40px; padding: 16px 0;
        }
        .performance-item { text-align: center; }
        .performance-value { font-size: 32px; font-weight: 600; color: #1890ff; }
        .performance-label { font-size: 14px; color: #8c8c8c; margin-top: 4px; }

        /* 雷达图区域 */
        .radar-section {
            padding: 20px 0; border-top: 1px solid #f0f0f0;
            display: flex; justify-content: center;
        }
        .radar-chart {
            width: 280px; height: 200px; position: relative;
        }
        .radar-label {
            position: absolute; font-size: 12px; color: #8c8c8c;
            text-align: center;
        }
        .radar-score {
            position: absolute; font-size: 12px; color: #1890ff;
            text-align: center;
        }

        /* 评价维度分析 */
        .analysis-section { padding: 20px 24px; border-top: 1px solid #f0f0f0; }
        .analysis-title {
            font-size: 16px; font-weight: 600; color: #262626; margin-bottom: 16px;
        }
        .analysis-card {
            background: #f0f5ff; border: 1px solid #d6e4ff; border-radius: 8px;
            padding: 16px; margin-bottom: 12px;
        }
        .analysis-card-title {
            font-size: 14px; font-weight: 600; color: #262626; margin-bottom: 8px;
        }
        .analysis-card-content {
            font-size: 14px; color: #595959; line-height: 1.8;
        }
        .improvement-list { list-style: none; }
        .improvement-list li {
            padding: 8px 0; font-size: 14px; color: #595959;
            border-bottom: 1px dashed #e8e8e8; line-height: 1.6;
        }
        .improvement-list li:last-child { border-bottom: none; }
        .improvement-list li::before {
            content: '•'; color: #1890ff; font-weight: bold; margin-right: 8px;
        }

        /* 问题反馈区 */
        .feedback-section {
            margin: 16px; background: #fff1f0; border: 1px solid #ffa39e;
            border-radius: 8px; padding: 20px;
        }
        .feedback-section-title {
            font-size: 16px; font-weight: 600; color: #cf1322; margin-bottom: 16px;
            display: flex; align-items: center; gap: 8px;
        }
        .feedback-row { display: flex; margin-bottom: 12px; }
        .feedback-row:last-child { margin-bottom: 0; }
        .feedback-label { width: 80px; color: #8c8c8c; font-size: 14px; flex-shrink: 0; }
        .feedback-value { flex: 1; color: #262626; font-size: 14px; }
        .feedback-value.desc {
            background: #fff; padding: 12px; border-radius: 4px; line-height: 1.6;
            border: 1px solid #ffd8bf;
        }
        .feedback-tag-category {
            display: inline-block; padding: 4px 12px; background: #fff7e6;
            color: #fa8c16; border-radius: 4px; font-size: 14px;
            border: 1px solid #ffd591;
        }
    </style>
</head>
<body>
    <div class="drawer-overlay">
        <div class="drawer">
            <div class="drawer-header">
                <h3 class="drawer-title">郭英旋</h3>
                <span class="close-btn">×</span>
            </div>
            <div class="drawer-body">
                <!-- 综合报告内容 -->
                <div class="report-container">
                    <div class="report-header">
                        <div class="report-header-top">
                            <div class="report-user-info">
                                <div class="report-user-avatar">郭</div>
                                <div class="report-user-name">郭英旋</div>
                            </div>
                            <span class="feedback-badge dislike">👎 点踩</span>
                        </div>

                        <div class="overall-performance">
                            <div class="performance-item">
                                <div class="performance-value">46.4</div>
                                <div class="performance-label">得分</div>
                            </div>
                            <div class="performance-item">
                                <div class="performance-value">3</div>
                                <div class="performance-label">对练轮次</div>
                            </div>
                            <div class="performance-item">
                                <div class="performance-value">47秒</div>
                                <div class="performance-label">对练时长</div>
                            </div>
                        </div>

                        <div class="radar-section">
                            <div class="radar-chart">
                                <div class="radar-label" style="top: 0; left: 50%; transform: translateX(-50%);">语义匹配</div>
                                <div class="radar-score" style="top: 18px; left: 50%; transform: translateX(-50%);">14.4/36</div>
                                <div class="radar-label" style="top: 50%; right: 0; transform: translateY(-50%);">流畅性检测</div>
                                <div class="radar-score" style="top: 50%; right: 5px; transform: translateY(-50%);">20/20</div>
                                <div class="radar-label" style="bottom: 0; left: 50%; transform: translateX(-50%);">语速检测</div>
                                <div class="radar-score" style="bottom: 18px; left: 50%; transform: translateX(-50%);">12/20</div>
                                <div class="radar-label" style="top: 50%; left: 0; transform: translateY(-50%);">考核点匹配</div>
                                <div class="radar-score" style="top: 50%; left: 5px; transform: translateY(-50%);">0/24</div>
                                <svg width="280" height="200" style="position: absolute; top: 0; left: 0;">
                                    <polygon points="140,35 230,100 140,145 50,100" fill="rgba(24,144,255,0.1)" stroke="#1890ff" stroke-width="2"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div class="analysis-section">
                        <div class="analysis-title">评价维度分析</div>

                        <div class="analysis-card">
                            <div class="analysis-card-title">表现分析</div>
                            <div class="analysis-card-content">
                                在本次训练中，你在流畅性方面表现出色，表达非常连贯。但在身份验证异议处理、保养与质保关系澄清以及座位险价格异议应对话术这三个知识点上，内容较为简略，未能充分覆盖考核点。例如，在身份验证证明异议处理中，你只简单回应了"先生、女士，您放心"，而没有详细解释如何证明自己的身份；在保养与质保关系澄清和座位险价格异议应对话术中，你的回答也过于简短，未能有效解答客户的疑问。
                            </div>
                        </div>

                        <div class="analysis-card">
                            <div class="analysis-card-title">优化建议</div>
                            <ul class="improvement-list">
                                <li>建议你在回答时更加详细地展开话术，确保涵盖所有关键点。</li>
                                <li>可以对照参考答案，梳理每个知识点的核心要点，并在练习中逐一突破。</li>
                                <li>此外，注意语速的调整，使其更加适中，增强表达的清晰度。</li>
                                <li>多加练习，逐步提高内容的完整性和丰富性。</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- 问题反馈区（仅点踩时展示） -->
                <div class="feedback-section">
                    <div class="feedback-section-title">
                        <span>问题反馈</span>
                        <span style="color: #ff4d4f;">●</span>
                    </div>
                    <div class="feedback-row">
                        <span class="feedback-label">问题类型：</span>
                        <span class="feedback-value">
                            <span class="feedback-tag-category">分析不专业</span>
                        </span>
                    </div>
                    <div class="feedback-row">
                        <span class="feedback-label">问题描述：</span>
                        <span class="feedback-value desc">
                            报告中的能力分析过于笼统，没有针对性建议。比如考核点匹配得分为0，但报告没有具体指出是哪些考核点没有命中，应该补充哪些内容。
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

### 6.4 话术陪练 - 单轮对话反馈详情

参照移动端"话术陪练详情页"设计，采用完整报告形式展示（非仅展示问答对话），保持原有内容和样式不变，在下方添加问题反馈区域（点踩时展示）。

**设计说明**：
- 与移动端话术陪练详情页内容保持一致：题目信息、参考答案、学员回答、考核点、能力评估、AI点评
- PC端布局适配：保持折叠面板、标签、进度条等组件，宽度适配800px抽屉
- 底部固定展示问题反馈区（仅点踩时展示）

**页面结构**：
1. **头部**：学员名称-题目名称-得分
2. **题目卡片**：题型标签、标题、得分、通过状态
3. **参考答案**（折叠面板）：文本内容+考核点标签
4. **学员回答**：语音播放器+转写文本+答题用时
5. **考核点**：命中/未命中标签
6. **能力评估**：关键词覆盖、语义准确性、语速控制、表达流畅度 四个维度+得分+说明
7. **AI点评**：AI评价内容
8. **问题反馈区**（底部固定，仅点踩时展示）：问题类型、问题描述

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; background: rgba(0,0,0,0.45); height: 100vh; }

        .drawer-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; }
        .drawer {
            position: fixed; top: 0; right: 0; width: 800px; height: 100%;
            background: #fff; box-shadow: -4px 0 16px rgba(0,0,0,0.15);
            display: flex; flex-direction: column;
        }

        .drawer-header {
            padding: 16px 24px; border-bottom: 1px solid #e8e8e8;
            display: flex; justify-content: space-between; align-items: center;
        }
        .drawer-title { font-size: 16px; font-weight: 600; color: #262626; }
        .close-btn { font-size: 20px; color: #8c8c8c; cursor: pointer; }

        .drawer-body { flex: 1; overflow-y: auto; background: #f5f7fa; }

        /* 报告内容区 */
        .report-content { padding: 16px; }

        /* 题目卡片 */
        .question-card {
            background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 16px;
        }
        .question-header {
            display: flex; align-items: center; gap: 12px; margin-bottom: 12px;
        }
        .question-tag {
            background: #e6f7ff; color: #1890ff; padding: 4px 12px;
            border-radius: 4px; font-size: 12px;
        }
        .question-title { font-size: 16px; font-weight: 600; color: #262626; flex: 1; }
        .question-score-wrap { text-align: right; }
        .question-score {
            font-size: 28px; font-weight: 600; color: #1890ff;
        }
        .question-score-label {
            font-size: 12px; color: #52c41a; margin-top: 4px;
        }
        .collapse-hint {
            color: #8c8c8c; font-size: 13px; text-align: center; padding-top: 12px;
            border-top: 1px solid #f0f0f0;
        }

        /* 折叠面板 */
        .collapse-section {
            background: #fff; border-radius: 8px; margin-bottom: 12px; overflow: hidden;
        }
        .collapse-header {
            padding: 16px 20px; display: flex; align-items: center; gap: 8px;
            cursor: pointer; background: #fafafa;
        }
        .collapse-icon { color: #1890ff; font-size: 16px; }
        .collapse-title { font-size: 14px; font-weight: 500; color: #262626; flex: 1; }
        .collapse-arrow { color: #8c8c8c; }
        .collapse-content { padding: 16px 20px; border-top: 1px solid #f0f0f0; }

        /* 参考答案标签 */
        .answer-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .answer-tag {
            background: #f6ffed; color: #52c41a; padding: 4px 12px;
            border-radius: 4px; font-size: 12px; border: 1px solid #b7eb8f;
        }
        .answer-tag.missed {
            background: #fff1f0; color: #ff4d4f; border-color: #ffa39e;
        }

        /* 参考答案文本 */
        .reference-text {
            font-size: 14px; color: #262626; line-height: 1.8;
        }
        .reference-label {
            color: #1890ff; font-weight: 500;
        }

        /* 学员回答 */
        .user-answer-content {
            font-size: 14px; color: #262626; line-height: 1.6; margin-bottom: 12px;
        }
        .audio-player {
            display: flex; align-items: center; gap: 12px; padding: 12px;
            background: #f5f5f5; border-radius: 8px;
        }
        .play-btn {
            width: 36px; height: 36px; border-radius: 50%;
            background: #1890ff; color: #fff; display: flex;
            align-items: center; justify-content: center; cursor: pointer;
        }
        .audio-progress {
            flex: 1; height: 4px; background: #e8e8e8; border-radius: 2px;
        }
        .audio-progress-fill {
            width: 60%; height: 100%; background: #1890ff; border-radius: 2px;
        }
        .audio-time { font-size: 12px; color: #8c8c8c; }
        .answer-time { font-size: 12px; color: #8c8c8c; margin-top: 8px; }

        /* 考核点 */
        .checkpoint-list { display: flex; flex-direction: column; gap: 8px; }
        .checkpoint-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }

        /* 能力评估 */
        .ability-list { display: flex; flex-direction: column; gap: 16px; }
        .ability-item { display: flex; align-items: flex-start; }
        .ability-info { flex: 1; }
        .ability-name {
            font-size: 14px; color: #262626; font-weight: 500;
        }
        .ability-desc {
            font-size: 12px; color: #8c8c8c; margin-top: 4px;
        }
        .ability-score {
            font-size: 16px; font-weight: 600; color: #262626; min-width: 60px; text-align: right;
        }

        /* AI点评 */
        .ai-comment {
            background: #e6f7ff; border-radius: 8px;
            padding: 16px; font-size: 14px; color: #262626; line-height: 1.8;
        }

        /* 问题反馈区 - 固定在底部 */
        .feedback-section {
            background: #fff1f0; border-top: 1px solid #ffa39e;
            padding: 20px 24px;
        }
        .feedback-section-title {
            font-size: 16px; font-weight: 600; color: #cf1322; margin-bottom: 16px;
            display: flex; align-items: center; gap: 8px;
        }
        .feedback-row { display: flex; margin-bottom: 12px; }
        .feedback-row:last-child { margin-bottom: 0; }
        .feedback-label { width: 80px; color: #8c8c8c; font-size: 14px; flex-shrink: 0; }
        .feedback-value { flex: 1; color: #262626; font-size: 14px; }
        .feedback-value.desc {
            background: #fff; padding: 12px; border-radius: 4px; line-height: 1.6;
            border: 1px solid #ffd8bf;
        }
        .feedback-tag-category {
            display: inline-block; padding: 4px 12px; background: #fff7e6;
            color: #fa8c16; border-radius: 4px; font-size: 14px;
            border: 1px solid #ffd591;
        }
    </style>
</head>
<body>
    <div class="drawer-overlay">
        <div class="drawer">
            <div class="drawer-header">
                <h3 class="drawer-title">训练报告 - 第3题</h3>
                <span class="close-btn">×</span>
            </div>
            <div class="drawer-body">
                <div class="report-content">
                    <!-- 题目信息 -->
                    <div class="question-card">
                        <div class="question-header">
                            <span class="question-tag">背诵</span>
                            <span class="question-title">新产品特色功能介绍</span>
                            <div class="question-score-wrap">
                                <div class="question-score">92.8</div>
                                <div class="question-score-label">已通过</div>
                            </div>
                        </div>
                        <div class="collapse-hint">收起详情 ↑</div>
                    </div>

                    <!-- 参考答案 -->
                    <div class="collapse-section">
                        <div class="collapse-header">
                            <span class="collapse-icon">💡</span>
                            <span class="collapse-title">参考答案</span>
                            <span class="collapse-arrow">▼</span>
                        </div>
                        <div class="collapse-content">
                            <div class="reference-text">
                                <span class="reference-label">必答词：</span><br>
                                相比市场同类产品，我们的核心优势在于：智能化核保系统将审核时间缩短80%，保费价格优惠在与15-20%。理赔周期缩短至3个工作日内。
                            </div>
                            <div class="answer-tags" style="margin-top: 12px;">
                                <span class="answer-tag">考核点</span>
                                <span class="answer-tag">必答词</span>
                                <span class="answer-tag">复利率值</span>
                                <span class="answer-tag">确定性收益</span>
                                <span class="answer-tag">40-50%替代率</span>
                                <span class="answer-tag">优惠</span>
                                <span class="answer-tag">养老规划</span>
                                <span class="answer-tag">养老保险</span>
                                <span class="answer-tag">不定向增值</span>
                            </div>
                        </div>
                    </div>

                    <!-- 你的回答 -->
                    <div class="collapse-section">
                        <div class="collapse-header">
                            <span class="collapse-icon">🎤</span>
                            <span class="collapse-title">你的回答</span>
                            <span class="collapse-arrow">▼</span>
                        </div>
                        <div class="collapse-content">
                            <div class="audio-player">
                                <div class="play-btn">▶</div>
                                <div class="audio-progress">
                                    <div class="audio-progress-fill"></div>
                                </div>
                                <span class="audio-time">03:02</span>
                            </div>
                            <div class="user-answer-content" style="margin-top: 12px;">
                                主要面向25-45岁的中产家庭，注重健康保障和子女教育规划，具有一定的保险意识和购买能力。这类客户追求高性价比、便捷的服务体验。
                            </div>
                            <div class="answer-time">用时：3分02秒</div>
                        </div>
                    </div>

                    <!-- 考核点 -->
                    <div class="collapse-section">
                        <div class="collapse-header">
                            <span class="collapse-icon">✓</span>
                            <span class="collapse-title">考核点</span>
                            <span class="collapse-arrow">▼</span>
                        </div>
                        <div class="collapse-content">
                            <div class="checkpoint-tags">
                                <span class="answer-tag">复利率值</span>
                                <span class="answer-tag missed">确定性收益</span>
                                <span class="answer-tag">40-50%替代率</span>
                                <span class="answer-tag">优惠</span>
                                <span class="answer-tag">养老规划</span>
                                <span class="answer-tag">养老保险</span>
                                <span class="answer-tag">不定向增值</span>
                            </div>
                        </div>
                    </div>

                    <!-- 能力评估 -->
                    <div class="collapse-section">
                        <div class="collapse-header">
                            <span class="collapse-icon">📊</span>
                            <span class="collapse-title">能力评估</span>
                            <span class="collapse-arrow">▼</span>
                        </div>
                        <div class="collapse-content">
                            <div class="ability-list">
                                <div class="ability-item">
                                    <div class="ability-info">
                                        <div class="ability-name">关键词覆盖</div>
                                        <div class="ability-desc">关键词覆盖完整，所有核心要点均已提及。</div>
                                    </div>
                                    <span class="ability-score">92.6分</span>
                                </div>
                                <div class="ability-item">
                                    <div class="ability-info">
                                        <div class="ability-name">语义准确性</div>
                                        <div class="ability-desc">语义表达准确，逻辑连贯，重点突出。</div>
                                    </div>
                                    <span class="ability-score">89.7分</span>
                                </div>
                                <div class="ability-item">
                                    <div class="ability-info">
                                        <div class="ability-name">语速控制</div>
                                        <div class="ability-desc">语速适中，节奏把控得当，听感舒适。</div>
                                    </div>
                                    <span class="ability-score">91.4分</span>
                                </div>
                                <div class="ability-item">
                                    <div class="ability-info">
                                        <div class="ability-name">表达流畅度</div>
                                        <div class="ability-desc">表达流畅自然，无明显停顿或重复。</div>
                                    </div>
                                    <span class="ability-score">85.9分</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- AI点评 -->
                    <div class="collapse-section">
                        <div class="collapse-header">
                            <span class="collapse-icon">🤖</span>
                            <span class="collapse-title">AI点评</span>
                            <span class="collapse-arrow">▼</span>
                        </div>
                        <div class="collapse-content">
                            <div class="ai-comment">
                                整体表现不错！语速控制得当，但在"产品优势"相关的话术上略显生疏，建议重点复习错题。
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 问题反馈区（仅点踩时展示，固定在底部） -->
            <div class="feedback-section">
                <div class="feedback-section-title">
                    <span>问题反馈</span>
                    <span style="color: #ff4d4f;">●</span>
                </div>
                <div class="feedback-row">
                    <span class="feedback-label">问题类型：</span>
                    <span class="feedback-value">
                        <span class="feedback-tag-category">评分不佳</span>
                    </span>
                </div>
                <div class="feedback-row">
                    <span class="feedback-label">问题描述：</span>
                    <span class="feedback-value desc">
                        我认为我的回答已经包含了要点，但AI点评只说"略显生疏"，没有具体指出哪里需要改进。而且评分标准不够清晰。
                    </span>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

### 6.5 话术陪练 - 综合报告反馈详情

同"情景陪练-综合报告"设计，保持原有综合报告的内容和样式不变，在下方添加问题反馈区域（点踩时展示），仅去掉AI角色展示（话术陪练无AI角色）。

```html
<!-- 话术陪练-综合报告详情页，参照6.3情景陪练-综合报告设计 -->
<!-- 主要差异：顶部信息区不显示AI角色，其余保持一致 -->
```

---

## 七、导出功能

### 7.1 导出交互设计

导出当前页面筛选后的**全部数据**，无需用户额外选择条件，点击【导出】按钮直接导出。

```
点赞明细/点踩明细页面
└── [导出Excel] - 一键导出当前页全部数据
```

### 7.2 导出文件结构

**单文件多Sheet**：

| Sheet名 | 内容 |
|---------|------|
| 单轮对话 | 所有反馈对象=单轮对话的数据 |
| 综合报告 | 所有反馈对象=综合报告的数据 |

**说明**：
- 若某类反馈对象无数据，仍保留该Sheet，内容为空
- 情景陪练和话术陪练的数据合并在一个Sheet中，通过"陪练类型"列区分

### 7.3 导出表头（统一）

#### Sheet1-单轮对话

| 字段名 | 说明 |
|--------|------|
| 场景ID | 场景或话术的唯一标识 |
| 场景名称 | 场景或话术名称 |
| 任务类型 | 情景陪练/话术陪练 |
| AI角色 | 情景陪练显示角色名，话术陪练显示"-" |
| 反馈类型 | 单轮对话 |
| 学员名称 | 反馈人姓名 |
| 账号 | 反馈人账号/工号 |
| 部门 | 反馈人所属部门 |
| **AI问题** | 情景=AI发言内容，话术=题目内容 |
| **学员答案** | 情景=学员发言内容，话术=学员答案 |
| 问题类别 | 点踩时的问题类别（点赞导出此列为空） |
| 问题描述 | 学员补充的描述（点赞导出此列为空） |
| 点赞/点踩时间 | 精确到秒（点赞页显示"点赞时间"，点踩页显示"点踩时间"） |

#### Sheet2-综合报告

| 字段名 | 说明 |
|--------|------|
| 场景ID | 场景或话术的唯一标识 |
| 场景名称 | 场景或话术名称 |
| 任务类型 | 情景陪练/话术陪练 |
| AI角色 | 情景陪练显示角色名，话术陪练显示"-" |
| 反馈类型 | 综合报告 |
| 学员名称 | 反馈人姓名 |
| 账号 | 反馈人账号/工号 |
| 部门 | 反馈人所属部门 |
| **报告内容（JSON）** | 报告完整内容，JSON字符串格式存储，便于AI批量分析 |
| 问题类别 | 点踩时的问题类别（点赞导出此列为空） |
| 问题描述 | 学员补充的描述（点赞导出此列为空） |
| 点赞/点踩时间 | 精确到秒（点赞页显示"点赞时间"，点踩页显示"点踩时间"） |

**综合报告JSON结构示例**：

```json
{
  "score": 86.5,
  "duration": "3分25秒",
  "rounds": 5,
  "dimensions": [
    {"name": "语义匹配", "score": 20, "total": 36},
    {"name": "流畅性检测", "score": 20, "total": 20}
  ],
  "analysis": "表现分析文本...",
  "suggestions": ["建议1", "建议2"],
  "aiComment": "AI点评内容..."
}
```

### 7.4 导出文件格式

- **格式**：Excel (.xlsx)
- **编码**：UTF-8
- **Sheet结构**：分两个Sheet（单轮对话、综合报告），便于区分和查看
- **综合报告内容格式**：以JSON字符串形式存储在对应列中，兼顾人工查看（基础信息表格化）和AI批量分析（JSON结构化解析）的需求
- **单文件限制**：最大导出1万条，超出时提示"数据量较大，请缩小时间范围后再导出"

---

## 八、数据说明

### 8.1 数据来源

| 数据项 | 来源表/接口 |
|--------|------------|
| 反馈记录 | 学员反馈记录表 |
| 训练记录 | 情景陪练/话术陪练训练记录表 |
| 对话内容 | 对话记录表（关联训练记录ID） |
| 学员信息 | 用户中心/企业组织架构 |
| 场景/话术信息 | 场景配置表/话术配置表 |

### 8.2 数据过滤规则

1. **取消的反馈**：物理删除，不参与查询和统计
2. **权限过滤**：仅展示当前管理员所属企业/部门的数据
3. **时间范围**：默认不限制（查询全部数据），用户可手动选择时间范围筛选

---

## 九、非功能需求

### 9.1 性能要求

- 列表页查询响应时间 < 2s
- 详情页加载时间 < 1s
- 导出功能支持异步导出，数据量>1000条时走任务队列

### 9.2 兼容性要求

- 支持Chrome、Edge、Firefox、Safari最新两个主版本
- 响应式适配：管理端最低分辨率1366×768

### 9.3 安全要求

- 所有接口需进行权限校验
- 导出功能需记录操作日志
- 敏感字段（如学员手机号）脱敏展示

---

## 十、后续优化方向（非本次需求）

1. **闭环管理**：支持管理员标记问题处理状态、关联到场景/Prompt优化
2. **统计分析**：增加数据看板、趋势分析、问题分布统计
3. **话术陪练综合报告**：待功能上线后，补充对应的反馈渠道
4. **智能分析**：基于反馈数据自动识别高频问题场景，主动推送优化建议

---

**文档结束**
