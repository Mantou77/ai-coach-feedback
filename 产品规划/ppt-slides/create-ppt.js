const pptxgen = require('pptxgenjs');
const html2pptx = require('c:/Users/SC2015121102/.cursor/skills/pptx/scripts/html2pptx.js');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = '产品部';
    pptx.title = '2026年度产品战略规划与迭代路线图';
    pptx.subject = '从培训交付走向业培一体、训战结合';

    const slidesDir = __dirname;
    const slides = [
        'slide1.html', // 封面
        'slide2.html', // 背景与年度主题
        'slide3.html', // 产品升级三大方向
        'slide4.html', // AI陪练全面升级
        'slide5.html', // AI产品矩阵
        'slide6.html', // 基础功能迭代
        'slide7.html', // 年度迭代路线图
        'slide8.html'  // 结语
    ];

    for (const slideFile of slides) {
        const slidePath = path.join(slidesDir, slideFile);
        console.log(`Processing: ${slideFile}`);
        await html2pptx(slidePath, pptx);
    }

    const outputPath = path.join(slidesDir, '..', '2026年度产品规划.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`Presentation created: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
