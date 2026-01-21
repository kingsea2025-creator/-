// 中药性格类型定义
const herbalTypes = {
    ginseng: {
        name: "人参型",
        icon: "🌱",
        subtitle: "温和补益 · 厚德载物",
        description: "你如同百草之王人参，性格温和，内敛稳重。你总是默默付出，给身边的人带来力量和支持。虽然不张扬，但你的价值无可替代。你懂得养生之道，注重内在修养，是团队中不可或缺的稳定力量。",
        traits: {
            性格: "温和内敛，稳重可靠",
            优势: "持久力强，善于支持他人",
            适合: "需要耐心和责任心的工作",
            建议: "多表达自己，增加自信"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    danggui: {
        name: "当归型",
        icon: "🌺",
        subtitle: "温暖活血 · 热情洋溢",
        description: "你像当归一样，充满温暖和热情，擅长调和人际关系。你关心他人，善于倾听，总能让周围的氛围变得融洽。你的存在就像一股暖流，滋养着每个与你相处的人。情感丰富的你，是天生的调解者和知心朋友。",
        traits: {
            性格: "热情温暖，善解人意",
            优势: "同理心强，人际关系好",
            适合: "沟通协调类工作",
            建议: "注意自我界限，避免过度付出"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    huangqi: {
        name: "黄芪型",
        icon: "💪",
        subtitle: "益气固表 · 坚韧不拔",
        description: "你如黄芪般具有强大的生命力和抵抗力，面对困难从不退缩。你意志坚定，执行力强，是团队中的实干家。你的正能量能感染他人，激励周围的人一起前进。你懂得保护自己的边界，同时也能给他人提供支持。",
        traits: {
            性格: "坚韧果断，积极向上",
            优势: "执行力强，抗压能力好",
            适合: "挑战性工作和领导岗位",
            建议: "学会适当放松，劳逸结合"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    gancao: {
        name: "甘草型",
        icon: "🤝",
        subtitle: "调和诸药 · 和谐共处",
        description: "你如同中药中的甘草，善于调和矛盾，让不同性格的人和谐相处。你平易近人，包容性强，在任何团队中都能找到自己的位置。你是天生的协调者，懂得平衡各方利益，让所有人都感到舒适。",
        traits: {
            性格: "平和友善，包容大度",
            优势: "协调能力强，人缘好",
            适合: "管理协调和服务行业",
            建议: "坚持原则，不要过分妥协"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    bohe: {
        name: "薄荷型",
        icon: "🌿",
        subtitle: "清凉疏散 · 灵动自在",
        description: "你像薄荷一样清新灵动，思维敏捷，创意十足。你热爱自由，不喜欢被束缚，总能带来新鲜的想法和独特的视角。你的出现能让沉闷的氛围瞬间活跃，是团队中的创意源泉和开心果。",
        traits: {
            性格: "活泼开朗，富有创意",
            优势: "思维敏捷，适应力强",
            适合: "创意设计和灵活性工作",
            建议: "培养专注力，坚持完成目标"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    gouqi: {
        name: "枸杞型",
        icon: "🔴",
        subtitle: "滋补肝肾 · 细水长流",
        description: "你如枸杞般注重养生和长远规划，懂得细水长流的道理。你有耐心，善于积累，不急于求成。你关注健康和生活品质，懂得平衡工作与生活。你的智慧在于懂得什么对自己真正重要。",
        traits: {
            性格: "务实稳健，有远见",
            优势: "规划能力强，注重品质",
            适合: "需要长期积累的专业领域",
            建议: "适当冒险，把握机会"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    juhua: {
        name: "菊花型",
        icon: "🌼",
        subtitle: "清热明目 · 淡泊明志",
        description: "你如菊花般高雅脱俗，内心平静，目标明确。你不被外界纷扰所动，能够保持清醒的头脑和独立的思考。你追求内心的平和与精神的富足，是真正懂得生活意义的智者。",
        traits: {
            性格: "淡然优雅，独立思考",
            优势: "洞察力强，不随波逐流",
            适合: "研究分析和艺术创作",
            建议: "多与他人交流，分享感受"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    },
    shanzha: {
        name: "山楂型",
        icon: "🍎",
        subtitle: "消食化积 · 直爽豪迈",
        description: "你像山楂一样酸甜可口，性格直爽，敢作敢当。你不喜欢拐弯抹角，总是直言不讳。虽然有时可能显得过于直接，但你的真诚让人信任。你善于解决问题，帮助他人化解困扰，是真正的行动派。",
        traits: {
            性格: "直率真诚，雷厉风行",
            优势: "执行力强，果断干练",
            适合: "需要快速决策的工作",
            建议: "注意表达方式，考虑他人感受"
        },
        scores: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    }
};

// 测试题目
const questions = [
    {
        id: 1,
        text: "当朋友向你倾诉烦恼时，你通常会？",
        options: [
            { text: "A. 静静倾听，给予温暖的陪伴", type: "ginseng", weight: 3 },
            { text: "B. 感同身受，提供情感支持", type: "danggui", weight: 3 },
            { text: "C. 给出实际建议，帮助解决问题", type: "huangqi", weight: 3 },
            { text: "D. 换个角度看问题，缓解焦虑", type: "bohe", weight: 3 }
        ]
    },
    {
        id: 2,
        text: "面对工作压力，你的应对方式是？",
        options: [
            { text: "A. 默默承受，坚持完成任务", type: "ginseng", weight: 3 },
            { text: "B. 寻求团队支持，共同解决", type: "gancao", weight: 3 },
            { text: "C. 迎难而上，把压力变动力", type: "huangqi", weight: 3 },
            { text: "D. 分析原因，制定长期计划", type: "gouqi", weight: 3 }
        ]
    },
    {
        id: 3,
        text: "周末的理想活动是？",
        options: [
            { text: "A. 在家休息，补充能量", type: "ginseng", weight: 2 },
            { text: "B. 和朋友聚会，增进感情", type: "danggui", weight: 2 },
            { text: "C. 户外运动，挑战自我", type: "huangqi", weight: 2 },
            { text: "D. 探索新地方，寻找灵感", type: "bohe", weight: 2 }
        ]
    },
    {
        id: 4,
        text: "团队讨论中，你的角色通常是？",
        options: [
            { text: "A. 倾听者，默默支持大家", type: "ginseng", weight: 3 },
            { text: "B. 调解者，协调不同意见", type: "gancao", weight: 3 },
            { text: "C. 推动者，督促进度落实", type: "huangqi", weight: 3 },
            { text: "D. 创意者，提出新想法", type: "bohe", weight: 3 }
        ]
    },
    {
        id: 5,
        text: "你最看重的生活态度是？",
        options: [
            { text: "A. 温和待人，厚德载物", type: "ginseng", weight: 3 },
            { text: "B. 关爱他人，传递温暖", type: "danggui", weight: 3 },
            { text: "C. 积极向上，永不放弃", type: "huangqi", weight: 3 },
            { text: "D. 淡泊名利，内心平和", type: "juhua", weight: 3 }
        ]
    },
    {
        id: 6,
        text: "遇到冲突时，你会？",
        options: [
            { text: "A. 保持沉默，避免激化", type: "ginseng", weight: 2 },
            { text: "B. 寻找共同点，和平解决", type: "gancao", weight: 3 },
            { text: "C. 直接沟通，表达立场", type: "shanzha", weight: 3 },
            { text: "D. 冷静分析，客观处理", type: "juhua", weight: 3 }
        ]
    },
    {
        id: 7,
        text: "你对未来的规划是？",
        options: [
            { text: "A. 稳扎稳打，一步一个脚印", type: "gouqi", weight: 3 },
            { text: "B. 随遇而安，享受当下", type: "bohe", weight: 2 },
            { text: "C. 设定目标，努力奋斗", type: "huangqi", weight: 3 },
            { text: "D. 顺其自然，不强求", type: "juhua", weight: 2 }
        ]
    },
    {
        id: 8,
        text: "你的社交风格是？",
        options: [
            { text: "A. 慢热型，但关系深厚", type: "ginseng", weight: 2 },
            { text: "B. 热情型，朋友众多", type: "danggui", weight: 3 },
            { text: "C. 直爽型，真诚待人", type: "shanzha", weight: 3 },
            { text: "D. 选择型，注重质量", type: "juhua", weight: 3 }
        ]
    },
    {
        id: 9,
        text: "面对变化，你的反应是？",
        options: [
            { text: "A. 需要时间适应", type: "ginseng", weight: 2 },
            { text: "B. 保持乐观，积极应对", type: "huangqi", weight: 2 },
            { text: "C. 快速调整，拥抱变化", type: "bohe", weight: 3 },
            { text: "D. 评估影响，谨慎行动", type: "gouqi", weight: 3 }
        ]
    },
    {
        id: 10,
        text: "你最喜欢的工作方式是？",
        options: [
            { text: "A. 独立完成，专注深入", type: "juhua", weight: 3 },
            { text: "B. 团队协作，互相配合", type: "gancao", weight: 3 },
            { text: "C. 高效执行，追求结果", type: "shanzha", weight: 3 },
            { text: "D. 灵活多变，富有创意", type: "bohe", weight: 3 }
        ]
    },
    {
        id: 11,
        text: "你认为自己最大的优点是？",
        options: [
            { text: "A. 可靠稳重，值得信赖", type: "ginseng", weight: 3 },
            { text: "B. 温暖体贴，善解人意", type: "danggui", weight: 3 },
            { text: "C. 坚韧不拔，永不放弃", type: "huangqi", weight: 3 },
            { text: "D. 包容大度，和谐相处", type: "gancao", weight: 3 }
        ]
    },
    {
        id: 12,
        text: "你的人生哲学更接近？",
        options: [
            { text: "A. 厚积薄发，日积月累", type: "gouqi", weight: 3 },
            { text: "B. 活在当下，享受生活", type: "bohe", weight: 3 },
            { text: "C. 淡泊明志，宁静致远", type: "juhua", weight: 3 },
            { text: "D. 真诚直率，敢作敢当", type: "shanzha", weight: 3 }
        ]
    }
];

let currentQuestion = 0;
let answers = [];
let scores = {};

// 初始化分数
function initScores() {
    for (let type in herbalTypes) {
        scores[type] = 0;
    }
}

// 开始测试
function startTest() {
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('questionScreen').style.display = 'block';
    currentQuestion = 0;
    answers = [];
    initScores();
    showQuestion();
}

// 显示问题
function showQuestion() {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;
    
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('questionNumber').textContent = `问题 ${currentQuestion + 1} / ${questions.length}`;
    document.getElementById('questionText').textContent = question.text;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option.text;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
}

// 选择选项
function selectOption(index) {
    const question = questions[currentQuestion];
    const selectedOption = question.options[index];
    
    // 记录答案
    answers.push({
        questionId: question.id,
        option: index,
        type: selectedOption.type,
        weight: selectedOption.weight
    });
    
    // 累加分数
    scores[selectedOption.type] += selectedOption.weight;
    
    // 显示选中效果
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    
    // 延迟后进入下一题
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 500);
}

// 显示结果
function showResult() {
    // 找出得分最高的类型
    let maxScore = 0;
    let resultType = 'ginseng';
    
    for (let type in scores) {
        if (scores[type] > maxScore) {
            maxScore = scores[type];
            resultType = type;
        }
    }
    
    const result = herbalTypes[resultType];
    
    // 切换到结果页面
    document.getElementById('questionScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    // 显示结果内容
    document.getElementById('resultIcon').textContent = result.icon;
    document.getElementById('resultTitle').textContent = result.name;
    document.getElementById('resultSubtitle').textContent = result.subtitle;
    document.getElementById('resultDescription').textContent = result.description;
    
    // 显示特质
    const traitsContainer = document.getElementById('resultTraits');
    traitsContainer.innerHTML = '';
    
    for (let key in result.traits) {
        const traitDiv = document.createElement('div');
        traitDiv.className = 'trait-item';
        traitDiv.innerHTML = `
            <div class="trait-label">${key}</div>
            <div>${result.traits[key]}</div>
        `;
        traitsContainer.appendChild(traitDiv);
    }
}

// 重新测试
function restartTest() {
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('startScreen').style.display = 'block';
    currentQuestion = 0;
    answers = [];
    initScores();
}

// 分享结果
function shareResult() {
    const resultTitle = document.getElementById('resultTitle').textContent;
    const resultSubtitle = document.getElementById('resultSubtitle').textContent;
    const shareText = `我在中药性格测试中是【${resultTitle}】\n${resultSubtitle}\n快来测测你是哪种中药性格！`;
    const shareUrl = window.location.href;
    
    // 微信浏览器检测
    const isWechat = /micromessenger/i.test(navigator.userAgent);
    
    if (isWechat) {
        // 微信中提示右上角分享
        alert('请点击右上角"..."按钮，分享给朋友或朋友圈！');
    } else if (navigator.share) {
        // 支持原生分享API
        navigator.share({
            title: '中药性格测试',
            text: shareText,
            url: shareUrl
        }).catch(err => console.log('分享失败', err));
    } else {
        // 复制到剪贴板
        const fullText = shareText + '\n链接: ' + shareUrl;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText).then(() => {
                showToast('✅ 结果已复制到剪贴板！');
            }).catch(() => {
                fallbackCopy(fullText);
            });
        } else {
            fallbackCopy(fullText);
        }
    }
}

// 备用复制方法
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        showToast('✅ 结果已复制到剪贴板！');
    } catch (err) {
        showToast('❌ 复制失败，请手动复制');
    }
    document.body.removeChild(textArea);
}

// 显示提示信息
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-size: 16px;
        z-index: 10000;
        animation: fadeInOut 2s ease;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        document.body.removeChild(toast);
    }, 2000);
}

// 生成二维码
function generateQRCode() {
    const modal = document.getElementById('qrcodeModal');
    const container = document.getElementById('qrcodeContainer');
    
    // 清空之前的二维码
    container.innerHTML = '';
    
    // 生成二维码
    const url = window.location.href;
    new QRCode(container, {
        text: url,
        width: 200,
        height: 200,
        colorDark: '#8B4513',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
    
    modal.style.display = 'flex';
}

// 关闭二维码
function closeQRCode() {
    document.getElementById('qrcodeModal').style.display = 'none';
}
