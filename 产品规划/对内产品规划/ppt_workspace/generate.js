const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx.js');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    
    // 设置演示文稿属性
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = '产品部';
    pptx.title = '2026年度产品战略规划与迭代路线图';
    pptx.subject = '从"培训交付"走向"业培一体、训战结合"';
    pptx.company = '思创';
    
    const slides = [
        'slide1.html',  // 封面页
        'slide2.html',  // 产品升级三大方向
        'slide3.html',  // AI 陪练全面升级
        'slide4.html',  // AI 产品矩阵
        'slide5.html',  // 基础功能迭代
        'slide6.html',  // 2026年度产品迭代路线图
        'slide7.html'   // 结语与致谢
    ];
    
    // 依次转换每张幻灯片
    for (let i = 0; i < slides.length; i++) {
        const htmlFile = path.join(__dirname, slides[i]);
        console.log(`正在处理: ${slides[i]}...`);
        
        try {
            await html2pptx(htmlFile, pptx);
            console.log(`  ✓ ${slides[i]} 处理完成`);
        } catch (error) {
            console.error(`  ✗ ${slides[i]} 处理失败:`, error.message);
            throw error;
        }
    }
    
    // 保存文件
    const outputPath = path.join(__dirname, '2026年度产品战略规划.pptx');
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\n✓ PPT已生成: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('生成PPT时出错:', err);
    process.exit(1);
});
