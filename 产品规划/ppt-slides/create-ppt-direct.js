const pptxgen = require('pptxgenjs');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_16x9';
pptx.author = '产品部';
pptx.title = '2026年度产品战略规划与迭代路线图';

// Color palette
const COLORS = {
    primary: '1C4E80',
    secondary: '2E86AB',
    accent: 'F18F01',
    green: '38A169',
    purple: '805AD5',
    textDark: '2D3748',
    textGray: '4A5568',
    textLight: '718096',
    bgLight: 'F5F7FA',
    white: 'FFFFFF',
    lightBlue: 'A8D0E6',
    lightOrange: 'FEF3E2',
    lightGreen: 'E6F6EC',
    lightPurple: 'EDE9F7'
};

// ==================== Slide 1: Cover ====================
const slide1 = pptx.addSlide();
slide1.background = { color: COLORS.primary };

// Accent bar top
slide1.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.1,
    fill: { color: COLORS.accent },
    line: { color: COLORS.accent }
});

// Main title
slide1.addText('2026年度产品战略规划与迭代路线图', {
    x: 0.5, y: 2.2, w: 9, h: 0.8,
    fontSize: 36, fontFace: 'Arial', color: COLORS.white, bold: true,
    align: 'center'
});

// Subtitle
slide1.addText('从"培训交付"走向"业培一体、训战结合"', {
    x: 0.5, y: 3.1, w: 9, h: 0.5,
    fontSize: 18, fontFace: 'Arial', color: COLORS.lightBlue,
    align: 'center'
});

// Year badge
slide1.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 3.8, y: 4.3, w: 2.4, h: 0.5,
    fill: { color: COLORS.accent },
    rectRadius: 0.05
});
slide1.addText('2026 产品规划', {
    x: 3.8, y: 4.3, w: 2.4, h: 0.5,
    fontSize: 14, fontFace: 'Arial', color: COLORS.white, bold: true,
    align: 'center', valign: 'middle'
});

// ==================== Slide 2: Background ====================
const slide2 = pptx.addSlide();
slide2.background = { color: COLORS.bgLight };

// Header
slide2.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLORS.primary }
});
slide2.addText('背景与年度主题', {
    x: 0.5, y: 0.25, w: 9, h: 0.5,
    fontSize: 24, fontFace: 'Arial', color: COLORS.white, bold: true
});

// Left card - Current state
slide2.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 1.3, w: 3.8, h: 3.2,
    fill: { color: COLORS.white },
    rectRadius: 0.1
});
slide2.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 1.3, w: 0.05, h: 3.2,
    fill: { color: COLORS.secondary }
});
slide2.addText('现状痛点', {
    x: 0.7, y: 1.1, w: 2, h: 0.3,
    fontSize: 14, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide2.addText('传统培训交付模式', {
    x: 0.7, y: 1.6, w: 3.4, h: 0.4,
    fontSize: 13, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide2.addText('侧重"看课、考试"，培训与业务实战脱节，学员学完难以应用，培训效果难以量化评估。', {
    x: 0.7, y: 2.1, w: 3.4, h: 1.5,
    fontSize: 11, fontFace: 'Arial', color: COLORS.textGray,
    valign: 'top'
});

// Arrow
slide2.addText('→', {
    x: 4.4, y: 2.5, w: 0.6, h: 0.5,
    fontSize: 36, fontFace: 'Arial', color: COLORS.accent,
    align: 'center', valign: 'middle'
});

// Right card - Target
slide2.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 5.1, y: 1.3, w: 3.8, h: 3.2,
    fill: { color: COLORS.white },
    rectRadius: 0.1
});
slide2.addShape(pptx.shapes.RECTANGLE, {
    x: 5.1, y: 1.3, w: 0.05, h: 3.2,
    fill: { color: COLORS.accent }
});
slide2.addText('目标愿景', {
    x: 5.3, y: 1.1, w: 2, h: 0.3,
    fontSize: 14, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide2.addText('训战结合新模式', {
    x: 5.3, y: 1.6, w: 3.4, h: 0.4,
    fontSize: 13, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide2.addText('让培训在实战中发生，让 AI 成为学员的随身教练，实现从"学完"到"做到"的闭环。', {
    x: 5.3, y: 2.1, w: 3.4, h: 1.5,
    fontSize: 11, fontFace: 'Arial', color: COLORS.textGray,
    valign: 'top'
});

// ==================== Slide 3: Three Directions ====================
const slide3 = pptx.addSlide();
slide3.background = { color: COLORS.bgLight };

// Header
slide3.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLORS.primary }
});
slide3.addText('2026年产品升级方向', {
    x: 0.5, y: 0.25, w: 9, h: 0.5,
    fontSize: 24, fontFace: 'Arial', color: COLORS.white, bold: true
});

// Card 1: AI陪练
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.4, y: 1.15, w: 2.9, h: 3.85,
    fill: { color: COLORS.white },
    rectRadius: 0.1
});
slide3.addShape(pptx.shapes.RECTANGLE, {
    x: 0.4, y: 1.15, w: 2.9, h: 0.05,
    fill: { color: COLORS.secondary }
});
slide3.addText('🤖', { x: 0.55, y: 1.35, w: 0.5, h: 0.5, fontSize: 20 });
slide3.addText('AI 陪练优化升级', {
    x: 0.55, y: 1.9, w: 2.6, h: 0.35,
    fontSize: 13, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide3.addText('核心内容', {
    x: 0.55, y: 2.35, w: 2, h: 0.25,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText([
    { text: '1. Sparring 2.0：搭建效率、效果、评分与激励全方位升级\n', options: { fontSize: 9, color: COLORS.textDark } },
    { text: '2. 新增模式：上线"读背练"与"演讲陪练"', options: { fontSize: 9, color: COLORS.textDark } }
], {
    x: 0.55, y: 2.6, w: 2.6, h: 1.2,
    fontFace: 'Arial', valign: 'top'
});
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 4.1, w: 2.6, h: 0.75,
    fill: { color: 'F7FAFC' },
    rectRadius: 0.05
});
slide3.addText('对应价值', {
    x: 0.65, y: 4.15, w: 2, h: 0.25,
    fontSize: 8, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText('实战演练更真实，搭建更轻松', {
    x: 0.65, y: 4.4, w: 2.4, h: 0.35,
    fontSize: 10, fontFace: 'Arial', color: COLORS.secondary, bold: true
});

// Card 2: AI产品矩阵
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 3.5, y: 1.15, w: 2.9, h: 3.85,
    fill: { color: COLORS.white },
    rectRadius: 0.1
});
slide3.addShape(pptx.shapes.RECTANGLE, {
    x: 3.5, y: 1.15, w: 2.9, h: 0.05,
    fill: { color: COLORS.accent }
});
slide3.addText('🧩', { x: 3.65, y: 1.35, w: 0.5, h: 0.5, fontSize: 20 });
slide3.addText('AI 产品矩阵', {
    x: 3.65, y: 1.9, w: 2.6, h: 0.35,
    fontSize: 13, fontFace: 'Arial', color: 'C05621', bold: true
});
slide3.addText('核心内容', {
    x: 3.65, y: 2.35, w: 2, h: 0.25,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText([
    { text: '1. AI萃取：金牌话术自动沉淀\n', options: { fontSize: 9, color: COLORS.textDark } },
    { text: '2. 能力诊断：基于实战数据能力建模\n', options: { fontSize: 9, color: COLORS.textDark } },
    { text: '3. 智能教练：个性化推荐与计划生成', options: { fontSize: 9, color: COLORS.textDark } }
], {
    x: 3.65, y: 2.6, w: 2.6, h: 1.2,
    fontFace: 'Arial', valign: 'top'
});
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 3.65, y: 4.1, w: 2.6, h: 0.75,
    fill: { color: 'F7FAFC' },
    rectRadius: 0.05
});
slide3.addText('对应价值', {
    x: 3.75, y: 4.15, w: 2, h: 0.25,
    fontSize: 8, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText('形成"萃取-诊断-推荐"的闭环', {
    x: 3.75, y: 4.4, w: 2.4, h: 0.35,
    fontSize: 10, fontFace: 'Arial', color: 'C05621', bold: true
});

// Card 3: 基础功能
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 6.6, y: 1.15, w: 2.9, h: 3.85,
    fill: { color: COLORS.white },
    rectRadius: 0.1
});
slide3.addShape(pptx.shapes.RECTANGLE, {
    x: 6.6, y: 1.15, w: 2.9, h: 0.05,
    fill: { color: COLORS.green }
});
slide3.addText('⚙️', { x: 6.75, y: 1.35, w: 0.5, h: 0.5, fontSize: 20 });
slide3.addText('基础功能迭代', {
    x: 6.75, y: 1.9, w: 2.6, h: 0.35,
    fontSize: 13, fontFace: 'Arial', color: '276749', bold: true
});
slide3.addText('核心内容', {
    x: 6.75, y: 2.35, w: 2, h: 0.25,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText([
    { text: '1. 智能底座：AI阅卷、AI数据分析\n', options: { fontSize: 9, color: COLORS.textDark } },
    { text: '2. 趣味性增强：游戏化勋章与排行榜\n', options: { fontSize: 9, color: COLORS.textDark } },
    { text: '3. 体验补短：标签体系、富文本考试', options: { fontSize: 9, color: COLORS.textDark } }
], {
    x: 6.75, y: 2.6, w: 2.6, h: 1.2,
    fontFace: 'Arial', valign: 'top'
});
slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 6.75, y: 4.1, w: 2.6, h: 0.75,
    fill: { color: 'F7FAFC' },
    rectRadius: 0.05
});
slide3.addText('对应价值', {
    x: 6.85, y: 4.15, w: 2, h: 0.25,
    fontSize: 8, fontFace: 'Arial', color: COLORS.textLight
});
slide3.addText('提升学员参与感，赋能管理提效', {
    x: 6.85, y: 4.4, w: 2.4, h: 0.35,
    fontSize: 10, fontFace: 'Arial', color: '276749', bold: true
});

// ==================== Slide 4: AI陪练升级 ====================
const slide4 = pptx.addSlide();
slide4.background = { color: COLORS.bgLight };

// Header
slide4.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLORS.primary }
});
slide4.addText('AI 陪练全面升级', {
    x: 0.5, y: 0.2, w: 9, h: 0.4,
    fontSize: 22, fontFace: 'Arial', color: COLORS.white, bold: true
});
slide4.addText('Sparring 2.0 深度进化 + 新模式拓展', {
    x: 0.5, y: 0.55, w: 9, h: 0.25,
    fontSize: 11, fontFace: 'Arial', color: COLORS.lightBlue
});

// Left section label
slide4.addText('Sparring 2.0 四维升级', {
    x: 0.4, y: 1.05, w: 3, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: COLORS.primary, bold: true
});

// Quad grid - 4 cards
const quadCards = [
    { title: '场景搭建效率提升', items: ['模版化一键复用', 'AI辅助生成变量'], color: COLORS.secondary, x: 0.4, y: 1.4 },
    { title: '陪练效果全面升级', items: ['对话反应更拟真', '性格画像差异化'], color: COLORS.accent, x: 2.9, y: 1.4 },
    { title: '评分与推荐更精准', items: ['纠错词库优化', '优先引用企业话术库'], color: COLORS.green, x: 0.4, y: 2.9 },
    { title: '激励与反馈闭环', items: ['深度打通勋章体系', '双向反馈渠道'], color: COLORS.purple, x: 2.9, y: 2.9 }
];

quadCards.forEach(card => {
    slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: card.x, y: card.y, w: 2.35, h: 1.35,
        fill: { color: COLORS.white },
        rectRadius: 0.08
    });
    slide4.addShape(pptx.shapes.RECTANGLE, {
        x: card.x, y: card.y, w: 0.04, h: 1.35,
        fill: { color: card.color }
    });
    slide4.addText(card.title, {
        x: card.x + 0.15, y: card.y + 0.1, w: 2.1, h: 0.3,
        fontSize: 10, fontFace: 'Arial', color: COLORS.primary, bold: true
    });
    slide4.addText(card.items.map(i => '• ' + i).join('\n'), {
        x: card.x + 0.15, y: card.y + 0.45, w: 2.1, h: 0.8,
        fontSize: 9, fontFace: 'Arial', color: COLORS.textGray,
        valign: 'top'
    });
});

// Right section
slide4.addText('新增模式拓展', {
    x: 5.5, y: 1.05, w: 3, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: COLORS.primary, bold: true
});

slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 5.5, y: 1.4, w: 4, h: 2.85,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide4.addShape(pptx.shapes.RECTANGLE, {
    x: 5.5, y: 1.4, w: 4, h: 0.04,
    fill: { color: COLORS.accent }
});

slide4.addText('场景覆盖更全面', {
    x: 5.65, y: 1.55, w: 3.7, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: 'C05621', bold: true
});

// Mode 1
slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 5.65, y: 1.95, w: 3.7, h: 1,
    fill: { color: COLORS.lightOrange },
    rectRadius: 0.05
});
slide4.addText([
    { text: '读背练模式 ', options: { fontSize: 10, bold: true, color: 'C05621' } },
    { text: 'P0', options: { fontSize: 8, bold: true, color: COLORS.white } }
], {
    x: 5.75, y: 2.05, w: 3.5, h: 0.25,
    fontFace: 'Arial'
});
slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 7.55, y: 2.05, w: 0.35, h: 0.2,
    fill: { color: 'E53E3E' },
    rectRadius: 0.03
});
slide4.addText('针对基础知识记忆，实现"提炼-读背-检测"一体化闭环训练。', {
    x: 5.75, y: 2.35, w: 3.5, h: 0.5,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

// Mode 2
slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 5.65, y: 3.05, w: 3.7, h: 1,
    fill: { color: COLORS.lightOrange },
    rectRadius: 0.05
});
slide4.addText([
    { text: '演讲/产品介绍陪练 ', options: { fontSize: 10, bold: true, color: 'C05621' } },
    { text: 'P1', options: { fontSize: 8, bold: true, color: COLORS.white } }
], {
    x: 5.75, y: 3.15, w: 3.5, h: 0.25,
    fontFace: 'Arial'
});
slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 8.35, y: 3.15, w: 0.35, h: 0.2,
    fill: { color: 'DD6B20' },
    rectRadius: 0.03
});
slide4.addText('针对长文汇报场景，AI辅助生成考点与评估报告。', {
    x: 5.75, y: 3.45, w: 3.5, h: 0.5,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

// ==================== Slide 5: AI产品矩阵 ====================
const slide5 = pptx.addSlide();
slide5.background = { color: COLORS.bgLight };

// Header
slide5.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLORS.primary }
});
slide5.addText('AI 产品矩阵', {
    x: 0.5, y: 0.2, w: 9, h: 0.4,
    fontSize: 22, fontFace: 'Arial', color: COLORS.white, bold: true
});
slide5.addText('智能化赋能全链路', {
    x: 0.5, y: 0.55, w: 9, h: 0.25,
    fontSize: 11, fontFace: 'Arial', color: COLORS.lightBlue
});

// Flow diagram
const flowItems = [
    { text: '数据流', color: COLORS.secondary, x: 0.5 },
    { text: 'AI 萃取', color: COLORS.accent, x: 2.15 },
    { text: '能力诊断', color: COLORS.green, x: 3.8 },
    { text: '智能推荐', color: COLORS.purple, x: 5.45 },
    { text: '训练提升', color: COLORS.secondary, x: 7.1 }
];

flowItems.forEach((item, i) => {
    slide5.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: item.x, y: 1.15, w: 1.45, h: 0.5,
        fill: { color: COLORS.white },
        rectRadius: 0.05
    });
    slide5.addShape(pptx.shapes.RECTANGLE, {
        x: item.x, y: 1.6, w: 1.45, h: 0.04,
        fill: { color: item.color }
    });
    slide5.addText(item.text, {
        x: item.x, y: 1.15, w: 1.45, h: 0.5,
        fontSize: 10, fontFace: 'Arial', color: COLORS.primary, bold: true,
        align: 'center', valign: 'middle'
    });
    if (i < flowItems.length - 1) {
        slide5.addText('→', {
            x: item.x + 1.5, y: 1.15, w: 0.4, h: 0.5,
            fontSize: 16, fontFace: 'Arial', color: 'CBD5E0',
            align: 'center', valign: 'middle'
        });
    }
});

// Detail cards
const detailCards = [
    { title: 'AI 萃取', desc: '自动从陪练与录音中沉淀"金牌话术"，反哺业务资产库。', color: COLORS.accent, titleColor: 'C05621', x: 0.5 },
    { title: '能力诊断', desc: '基于多维实战数据，实现学员/团队能力精准画像与成长趋势追踪。', color: COLORS.green, titleColor: '276749', x: 2.75 },
    { title: '智能推荐/教练', desc: '基于能力缺陷推送资源，一键生成学习计划，辅助学员自主成长。', color: COLORS.purple, titleColor: '553C9A', x: 5 },
    { title: 'AI 助手', desc: '通过RAG双引擎优化，让平台海量课程知识"随问随答"。', color: COLORS.secondary, titleColor: COLORS.primary, x: 7.25 }
];

detailCards.forEach(card => {
    slide5.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: card.x, y: 1.95, w: 2.1, h: 2.2,
        fill: { color: COLORS.white },
        rectRadius: 0.08
    });
    slide5.addShape(pptx.shapes.RECTANGLE, {
        x: card.x, y: 1.95, w: 2.1, h: 0.04,
        fill: { color: card.color }
    });
    slide5.addText(card.title + ' ', {
        x: card.x + 0.1, y: 2.1, w: 1.9, h: 0.3,
        fontSize: 10, fontFace: 'Arial', color: card.titleColor, bold: true
    });
    slide5.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: card.x + 1.4, y: 2.12, w: 0.35, h: 0.2,
        fill: { color: 'E53E3E' },
        rectRadius: 0.03
    });
    slide5.addText('P0', {
        x: card.x + 1.4, y: 2.12, w: 0.35, h: 0.2,
        fontSize: 7, fontFace: 'Arial', color: COLORS.white, bold: true,
        align: 'center', valign: 'middle'
    });
    slide5.addText(card.desc, {
        x: card.x + 0.1, y: 2.5, w: 1.9, h: 1.5,
        fontSize: 9, fontFace: 'Arial', color: COLORS.textGray,
        valign: 'top'
    });
});

// ==================== Slide 6: 基础功能迭代 ====================
const slide6 = pptx.addSlide();
slide6.background = { color: COLORS.bgLight };

// Header
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLORS.primary }
});
slide6.addText('基础功能迭代', {
    x: 0.5, y: 0.2, w: 9, h: 0.4,
    fontSize: 22, fontFace: 'Arial', color: COLORS.white, bold: true
});
slide6.addText('增强趣味性与管理效能', {
    x: 0.5, y: 0.55, w: 9, h: 0.25,
    fontSize: 11, fontFace: 'Arial', color: COLORS.lightBlue
});

// Section 1: 趣味性
slide6.addText('趣味性与参与感提升', {
    x: 0.4, y: 1.1, w: 3, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 0.4, y: 1.35, w: 2.5, h: 0.02,
    fill: { color: COLORS.secondary }
});

slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.4, y: 1.5, w: 2.9, h: 2.6,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 0.4, y: 1.5, w: 0.04, h: 2.6,
    fill: { color: COLORS.secondary }
});
slide6.addText('游戏化激励体系', {
    x: 0.55, y: 1.65, w: 2.6, h: 0.3,
    fontSize: 10, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide6.addText('通过游戏化元素、多维勋章获取、多维排行榜等方式，激发学员竞争意识与学习热情。', {
    x: 0.55, y: 2, w: 2.6, h: 1,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray,
    valign: 'top'
});
slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.55, y: 3.2, w: 2.6, h: 0.7,
    fill: { color: 'E8F4FD' },
    rectRadius: 0.05
});
slide6.addText('让学习变得有趣，让成长可见', {
    x: 0.65, y: 3.35, w: 2.4, h: 0.4,
    fontSize: 9, fontFace: 'Arial', color: COLORS.secondary
});

// Section 2: 管理提效
slide6.addText('管理提效', {
    x: 3.5, y: 1.1, w: 2, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 3.5, y: 1.35, w: 2, h: 0.02,
    fill: { color: COLORS.accent }
});

slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 3.5, y: 1.5, w: 2.9, h: 1.2,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 3.5, y: 1.5, w: 0.04, h: 1.2,
    fill: { color: COLORS.accent }
});
slide6.addText('AI 主观题阅卷', {
    x: 3.65, y: 1.65, w: 2.6, h: 0.25,
    fontSize: 10, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide6.addText('"AI初评+人工复核"模式，大幅降低批改时间成本。', {
    x: 3.65, y: 1.95, w: 2.6, h: 0.6,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 3.5, y: 2.85, w: 2.9, h: 1.25,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 3.5, y: 2.85, w: 0.04, h: 1.25,
    fill: { color: COLORS.accent }
});
slide6.addText('AI 数据智能分析', {
    x: 3.65, y: 3, w: 2.6, h: 0.25,
    fontSize: 10, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide6.addText('报表问答化，支持对结果数据展开AI问答，快速获取洞察。', {
    x: 3.65, y: 3.3, w: 2.6, h: 0.7,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

// Section 3: 基础补齐
slide6.addText('基础体验补齐', {
    x: 6.6, y: 1.1, w: 2.5, h: 0.3,
    fontSize: 11, fontFace: 'Arial', color: COLORS.primary, bold: true
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 6.6, y: 1.35, w: 2.2, h: 0.02,
    fill: { color: COLORS.green }
});

slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 6.6, y: 1.5, w: 2.9, h: 1.2,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 6.6, y: 1.5, w: 0.04, h: 1.2,
    fill: { color: COLORS.green }
});
slide6.addText('标签体系权限管理', {
    x: 6.75, y: 1.65, w: 2.6, h: 0.25,
    fontSize: 10, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide6.addText('建立多级标签树，解决命名混乱及管理权责不清的问题。', {
    x: 6.75, y: 1.95, w: 2.6, h: 0.6,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 6.6, y: 2.85, w: 2.9, h: 1.25,
    fill: { color: COLORS.white },
    rectRadius: 0.08
});
slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 6.6, y: 2.85, w: 0.04, h: 1.25,
    fill: { color: COLORS.green }
});
slide6.addText('考试功能富文本优化', {
    x: 6.75, y: 3, w: 2.6, h: 0.25,
    fontSize: 10, fontFace: 'Arial', color: COLORS.textDark, bold: true
});
slide6.addText('题干、选项、解析支持图文穿插，提升出题灵活性。', {
    x: 6.75, y: 3.3, w: 2.6, h: 0.7,
    fontSize: 9, fontFace: 'Arial', color: COLORS.textGray
});

// ==================== Slide 7: Roadmap ====================
const slide7 = pptx.addSlide();
slide7.background = { color: COLORS.bgLight };

// Header
slide7.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.75,
    fill: { color: COLORS.primary }
});
slide7.addText('2026年度产品迭代路线图', {
    x: 0.5, y: 0.2, w: 9, h: 0.4,
    fontSize: 22, fontFace: 'Arial', color: COLORS.white, bold: true
});

// Quarter columns
const quarters = [
    {
        label: 'Q1', theme: '基础先行，AI初探',
        aiTasks: ['读背练模式上线', '陪练效果优化升级', '能力诊断 MVP 版', '智能推荐 MVP 版'],
        baseTasks: ['标签体系基础版上线', '考试功能富文本优化', '陪练双向反馈渠道'],
        x: 0.25
    },
    {
        label: 'Q2', theme: '能力驱动，资产沉淀',
        aiTasks: ['能力诊断迭代', '智能推荐迭代', '优秀话术萃取(陪练版)', 'RAG双引擎助手升级'],
        baseTasks: ['多维度结训数据分析', '标签体系完整版', '全域搜索效率优化'],
        x: 2.65
    },
    {
        label: 'Q3', theme: '场景破局，管理提效',
        aiTasks: ['演讲陪练上线', 'AI 主观题阅卷', 'AI 合规质检上线', '优秀话术萃取(录音版)'],
        baseTasks: ['趣味性/游戏化增强', '多维度排行榜上线', '调研问卷体验优化'],
        x: 5.05
    },
    {
        label: 'Q4', theme: '个性赋能，全域盘点',
        aiTasks: ['AI教练对话(计划侧)', '全平台年度数据盘点'],
        baseTasks: ['报表定制化配置优化', '运营报告AI数据集成'],
        x: 7.45
    }
];

quarters.forEach(q => {
    // Quarter label
    slide7.addText(q.label, {
        x: q.x, y: 0.9, w: 2.2, h: 0.35,
        fontSize: 18, fontFace: 'Arial', color: COLORS.primary, bold: true,
        align: 'center'
    });
    slide7.addText(q.theme, {
        x: q.x, y: 1.2, w: 2.2, h: 0.25,
        fontSize: 8, fontFace: 'Arial', color: COLORS.textGray,
        align: 'center'
    });
    
    // Task card
    slide7.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: q.x, y: 1.5, w: 2.2, h: 3.35,
        fill: { color: COLORS.white },
        rectRadius: 0.08
    });
    
    // AI tasks section
    slide7.addText('AI 核心', {
        x: q.x + 0.1, y: 1.6, w: 2, h: 0.2,
        fontSize: 7, fontFace: 'Arial', color: COLORS.textLight
    });
    
    let yOffset = 1.8;
    q.aiTasks.forEach(task => {
        slide7.addShape(pptx.shapes.RECTANGLE, {
            x: q.x + 0.1, y: yOffset + 0.05, w: 0.2, h: 0.04,
            fill: { color: COLORS.secondary },
            rectRadius: 0.02
        });
        const isBold = task.includes('智能推荐') || task.includes('能力诊断迭代') || task.includes('趣味性');
        slide7.addText(task, {
            x: q.x + 0.35, y: yOffset, w: 1.75, h: 0.28,
            fontSize: 7.5, fontFace: 'Arial', color: COLORS.textDark,
            bold: isBold, valign: 'middle'
        });
        yOffset += 0.32;
    });
    
    // Divider
    yOffset += 0.05;
    slide7.addShape(pptx.shapes.RECTANGLE, {
        x: q.x + 0.1, y: yOffset, w: 2, h: 0.01,
        fill: { color: 'E2E8F0' }
    });
    yOffset += 0.1;
    
    // Base tasks section
    slide7.addText('基础迭代', {
        x: q.x + 0.1, y: yOffset, w: 2, h: 0.2,
        fontSize: 7, fontFace: 'Arial', color: COLORS.textLight
    });
    yOffset += 0.2;
    
    q.baseTasks.forEach(task => {
        slide7.addShape(pptx.shapes.RECTANGLE, {
            x: q.x + 0.1, y: yOffset + 0.05, w: 0.2, h: 0.04,
            fill: { color: COLORS.accent },
            rectRadius: 0.02
        });
        const isBold = task.includes('趣味性');
        slide7.addText(task, {
            x: q.x + 0.35, y: yOffset, w: 1.75, h: 0.28,
            fontSize: 7.5, fontFace: 'Arial', color: COLORS.textDark,
            bold: isBold, valign: 'middle'
        });
        yOffset += 0.32;
    });
});

// ==================== Slide 8: Closing ====================
const slide8 = pptx.addSlide();
slide8.background = { color: COLORS.primary };

// Accent bar bottom
slide8.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 4.92, w: '100%', h: 0.1,
    fill: { color: COLORS.accent }
});

// Main message
slide8.addText('2026，让 AI 赋能每一场实战\n让成长触手可及', {
    x: 0.5, y: 1.8, w: 9, h: 1.2,
    fontSize: 28, fontFace: 'Arial', color: COLORS.white, bold: true,
    align: 'center', valign: 'middle'
});

// Sub message
slide8.addText('从"培训交付"走向"业培一体、训战结合"', {
    x: 0.5, y: 3.1, w: 9, h: 0.5,
    fontSize: 16, fontFace: 'Arial', color: COLORS.lightBlue,
    align: 'center'
});

// Thanks
slide8.addText('Thank You', {
    x: 0.5, y: 3.8, w: 9, h: 0.5,
    fontSize: 20, fontFace: 'Arial', color: COLORS.white,
    align: 'center'
});

// Save the presentation
pptx.writeFile({ fileName: 'd:/思创/产品规划/2026年度产品规划.pptx' })
    .then(() => console.log('PPT created successfully: d:/思创/产品规划/2026年度产品规划.pptx'))
    .catch(err => console.error('Error:', err));
