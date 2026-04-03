// ==================== 卡池数据 ====================

const BANNERS = {
    character: {
        name: '角色活动祈愿',
        subtitle: '「浮世绘梦」',
        up5star: [
            { name: '芙宁娜', icon: '🧜‍♀️', element: '水', type: '角色' },
        ],
        up4star: [
            { name: '菲谢尔', icon: '🏹', element: '雷', type: '角色' },
            { name: '诺艾尔', icon: '🛡️', element: '岩', type: '角色' },
            { name: '芭芭拉', icon: '💧', element: '水', type: '角色' },
        ],
        pool5star: [
            { name: '迪卢克', icon: '🔥', element: '火', type: '角色' },
            { name: '刻晴', icon: '⚡', element: '雷', type: '角色' },
            { name: '琴', icon: '🌪️', element: '风', type: '角色' },
            { name: '莫娜', icon: '🌊', element: '水', type: '角色' },
            { name: '七七', icon: '❄️', element: '冰', type: '角色' },
            { name: '提纳里', icon: '🌿', element: '草', type: '角色' },
        ],
        pool4star: [
            { name: '班尼特', icon: '⚔️', element: '火', type: '角色' },
            { name: '行秋', icon: '💧', element: '水', type: '角色' },
            { name: '香菱', icon: '🌶️', element: '火', type: '角色' },
            { name: '砂糖', icon: '🍬', element: '风', type: '角色' },
            { name: '重云', icon: '🧊', element: '冰', type: '角色' },
            { name: '辛焱', icon: '🎸', element: '火', type: '角色' },
            { name: '北斗', icon: '⚓', element: '雷', type: '角色' },
            { name: '凝光', icon: '💎', element: '岩', type: '角色' },
        ],
        pool3star: [
            { name: '旅行剑', icon: '🗡️', type: '武器' },
            { name: '黎明神剑', icon: '⚔️', type: '武器' },
            { name: '飞天御剑', icon: '🔪', type: '武器' },
            { name: '冷刃', icon: '🗡️', type: '武器' },
            { name: '黑缨枪', icon: '🔱', type: '武器' },
            { name: '魔导绪论', icon: '📕', type: '武器' },
            { name: '讨龙英杰谭', icon: '📗', type: '武器' },
            { name: '异世界行记', icon: '📘', type: '武器' },
            { name: '弹弓', icon: '🏹', type: '武器' },
            { name: '神射手之誓', icon: '🎯', type: '武器' },
            { name: '鸦羽弓', icon: '🪶', type: '武器' },
            { name: '以理服人', icon: '🔨', type: '武器' },
            { name: '沐浴龙血的剑', icon: '🐉', type: '武器' },
            { name: '铁影阔剑', icon: '🪓', type: '武器' },
        ],
    },
    weapon: {
        name: '武器活动祈愿',
        subtitle: '「神铸赋形」',
        up5star: [
            { name: '静水流涌之辉', icon: '✨', type: '武器', subtype: '单手剑' },
            { name: '裁断', icon: '⚔️', type: '武器', subtype: '双手剑' },
        ],
        up4star: [
            { name: '西风猎弓', icon: '🏹', type: '武器' },
            { name: '匣里龙吟', icon: '🐉', type: '武器' },
            { name: '西风长枪', icon: '🔱', type: '武器' },
        ],
        pool5star: [
            { name: '风鹰剑', icon: '🦅', type: '武器' },
            { name: '天空之刃', icon: '🌤️', type: '武器' },
            { name: '狼的末路', icon: '🐺', type: '武器' },
            { name: '天空之傲', icon: '☁️', type: '武器' },
            { name: '天空之脊', icon: '🔱', type: '武器' },
            { name: '四风原典', icon: '📖', type: '武器' },
            { name: '天空之卷', icon: '📕', type: '武器' },
            { name: '天空之翼', icon: '🏹', type: '武器' },
            { name: '阿莫斯之弓', icon: '🎯', type: '武器' },
        ],
        pool4star: [
            { name: '西风剑', icon: '🗡️', type: '武器' },
            { name: '笛剑', icon: '🎵', type: '武器' },
            { name: '祭礼大剑', icon: '🪓', type: '武器' },
            { name: '雨裁', icon: '🌧️', type: '武器' },
            { name: '流月针', icon: '🔱', type: '武器' },
            { name: '匣里日月', icon: '☀️', type: '武器' },
            { name: '流浪的晚星', icon: '⭐', type: '武器' },
            { name: '绝弦', icon: '🎻', type: '武器' },
            { name: '弓藏', icon: '🏹', type: '武器' },
            { name: '昭心', icon: '💜', type: '武器' },
            { name: '西风秘典', icon: '📗', type: '武器' },
        ],
        pool3star: [
            { name: '旅行剑', icon: '🗡️', type: '武器' },
            { name: '黎明神剑', icon: '⚔️', type: '武器' },
            { name: '飞天御剑', icon: '🔪', type: '武器' },
            { name: '冷刃', icon: '🗡️', type: '武器' },
            { name: '黑缨枪', icon: '🔱', type: '武器' },
            { name: '魔导绪论', icon: '📕', type: '武器' },
            { name: '讨龙英杰谭', icon: '📗', type: '武器' },
            { name: '弹弓', icon: '🏹', type: '武器' },
            { name: '神射手之誓', icon: '🎯', type: '武器' },
            { name: '以理服人', icon: '🔨', type: '武器' },
            { name: '铁影阔剑', icon: '🪓', type: '武器' },
        ],
    },
    standard: {
        name: '常驻祈愿',
        subtitle: '「奔行世间」',
        up5star: [],
        up4star: [],
        pool5star: [
            { name: '迪卢克', icon: '🔥', element: '火', type: '角色' },
            { name: '刻晴', icon: '⚡', element: '雷', type: '角色' },
            { name: '琴', icon: '🌪️', element: '风', type: '角色' },
            { name: '莫娜', icon: '🌊', element: '水', type: '角色' },
            { name: '七七', icon: '❄️', element: '冰', type: '角色' },
            { name: '提纳里', icon: '🌿', element: '草', type: '角色' },
            { name: '迪希雅', icon: '🔥', element: '火', type: '角色' },
            { name: '天空之刃', icon: '🌤️', type: '武器' },
            { name: '天空之傲', icon: '☁️', type: '武器' },
            { name: '天空之脊', icon: '🔱', type: '武器' },
            { name: '天空之卷', icon: '📕', type: '武器' },
            { name: '天空之翼', icon: '🏹', type: '武器' },
            { name: '风鹰剑', icon: '🦅', type: '武器' },
            { name: '狼的末路', icon: '🐺', type: '武器' },
            { name: '四风原典', icon: '📖', type: '武器' },
            { name: '阿莫斯之弓', icon: '🎯', type: '武器' },
            { name: '和璞鸢', icon: '🔱', type: '武器' },
        ],
        pool4star: [
            { name: '菲谢尔', icon: '🏹', element: '雷', type: '角色' },
            { name: '诺艾尔', icon: '🛡️', element: '岩', type: '角色' },
            { name: '芭芭拉', icon: '💧', element: '水', type: '角色' },
            { name: '班尼特', icon: '⚔️', element: '火', type: '角色' },
            { name: '行秋', icon: '💧', element: '水', type: '角色' },
            { name: '香菱', icon: '🌶️', element: '火', type: '角色' },
            { name: '砂糖', icon: '🍬', element: '风', type: '角色' },
            { name: '重云', icon: '🧊', element: '冰', type: '角色' },
            { name: '北斗', icon: '⚓', element: '雷', type: '角色' },
            { name: '凝光', icon: '💎', element: '岩', type: '角色' },
            { name: '雷泽', icon: '🐺', element: '雷', type: '角色' },
            { name: '安柏', icon: '🏹', element: '火', type: '角色' },
            { name: '丽莎', icon: '⚡', element: '雷', type: '角色' },
            { name: '凯亚', icon: '❄️', element: '冰', type: '角色' },
        ],
        pool3star: [
            { name: '旅行剑', icon: '🗡️', type: '武器' },
            { name: '黎明神剑', icon: '⚔️', type: '武器' },
            { name: '飞天御剑', icon: '🔪', type: '武器' },
            { name: '冷刃', icon: '🗡️', type: '武器' },
            { name: '黑缨枪', icon: '🔱', type: '武器' },
            { name: '魔导绪论', icon: '📕', type: '武器' },
            { name: '讨龙英杰谭', icon: '📗', type: '武器' },
            { name: '弹弓', icon: '🏹', type: '武器' },
            { name: '神射手之誓', icon: '🎯', type: '武器' },
            { name: '以理服人', icon: '🔨', type: '武器' },
            { name: '铁影阔剑', icon: '🪓', type: '武器' },
        ],
    },
};

// ==================== 状态管理 ====================

let state = {
    primogems: 16000,      // 原石
    totalRecharge: 0,      // 累计充值金额（元）
    currentBanner: 'character',  // 当前卡池
    // 每个卡池的独立保底状态
    bannerStates: {
        character: {
            pity5: 0,              // 5星保底计数
            pity4: 0,              // 4星保底计数
            isGuaranteed: false,    // 大保底（下次5星必出UP）
        },
        weapon: {
            pity5: 0,
            pity4: 0,
            isWeaponEpitomized: false, // 武器定轨
        },
        standard: {
            pity5: 0,
            pity4: 0,
        }
    },
    history: [],            // 抽卡历史
    collected: new Set(),   // 已获得的角色/武器
};

// 从 localStorage 加载
function loadState() {
    const saved = localStorage.getItem('genshin-gacha-state');
    if (saved) {
        const parsed = JSON.parse(saved);

        // 向后兼容：如果旧版本没有bannerStates，则创建
        if (!parsed.bannerStates) {
            parsed.bannerStates = {
                character: {
                    pity5: parsed.pity5 || 0,
                    pity4: parsed.pity4 || 0,
                    isGuaranteed: parsed.isGuaranteed || false,
                },
                weapon: {
                    pity5: parsed.pity5 || 0, // 旧版本共享计数
                    pity4: parsed.pity4 || 0,
                    isWeaponEpitomized: parsed.isWeaponEpitomized || false,
                },
                standard: {
                    pity5: parsed.pity5 || 0,
                    pity4: parsed.pity4 || 0,
                }
            };
        }

        // 确保所有卡池都有完整的字段
        const defaultStates = state.bannerStates;
        for (const banner of ['character', 'weapon', 'standard']) {
            if (!parsed.bannerStates[banner]) {
                parsed.bannerStates[banner] = { ...defaultStates[banner] };
            }
            // 合并缺失的字段
            parsed.bannerStates[banner] = { ...defaultStates[banner], ...parsed.bannerStates[banner] };
        }

        state = { ...state, ...parsed };
        state.collected = new Set(parsed.collected || []);
    }
    updateUI();
}

// 保存到 localStorage
function saveState() {
    const toSave = { ...state, collected: [...state.collected] };
    localStorage.setItem('genshin-gacha-state', JSON.stringify(toSave));
}

// 重置所有状态（清空历史记录和保底）
function resetAllState() {
    if (!confirm('确定要清空所有抽卡记录吗？\n这将重置所有保底计数和已收集的角色/武器，原石也会恢复到初始的16000。\n此操作不可撤销！')) {
        return;
    }

    // 重置到初始状态
    state = {
        primogems: 16000,
        totalRecharge: 0,
        currentBanner: 'character',
        bannerStates: {
            character: {
                pity5: 0,
                pity4: 0,
                isGuaranteed: false,
            },
            weapon: {
                pity5: 0,
                pity4: 0,
                isWeaponEpitomized: false,
            },
            standard: {
                pity5: 0,
                pity4: 0,
            }
        },
        history: [],
        collected: new Set(),
    };

    // 保存到本地存储
    saveState();

    // 更新UI
    updateUI();

    // 重新渲染历史记录（如果历史面板是打开的）
    if (!document.getElementById('history-panel').classList.contains('hidden')) {
        renderHistory();
    }

    // 显示提示
    alert('所有记录已清空，状态已重置！');
}

// ==================== 概率引擎 ====================

function getRates(pity5, pity4, banner) {
    // 5星概率：前73抽 0.6%，74抽起每抽+6%，90抽保底
    let rate5 = 0.006;
    if (pity5 >= 73) {
        rate5 = 0.006 + (pity5 - 72) * 0.06;
    }
    if (pity5 >= 89) rate5 = 1.0;

    // 4星概率：前8抽 5.1%，第9抽起每抽+51%，10抽保底
    let rate4 = 0.051;
    if (pity4 >= 8) {
        rate4 = 0.051 + (pity4 - 7) * 0.51;
    }
    if (pity4 >= 9) rate4 = 1.0 - rate5;

    return { rate5, rate4 };
}

function pullOne(banner) {
    const bannerData = BANNERS[banner];
    const bannerState = state.bannerStates[banner];

    // 确保状态存在
    if (!bannerState) {
        console.error(`No banner state found for ${banner}`);
        return null;
    }

    const { rate5, rate4 } = getRates(bannerState.pity5, bannerState.pity4, banner);
    const wasGuaranteed = bannerState.isGuaranteed; // 保存抽卡前的大保底状态
    const roll = Math.random();

    // 增加保底计数
    bannerState.pity5++;
    bannerState.pity4++;

    let result;
    let rarity;

    if (roll < rate5) {
        // 5星
        rarity = 5;
        // 抽到5星时重置5星和4星保底
        bannerState.pity5 = 0;
        bannerState.pity4 = 0; // 修复：5星也重置4星保底
        if (banner === 'character' && bannerData.up5star.length > 0) {
            // 角色池：50/50 或大保底
            if (bannerState.isGuaranteed || Math.random() < 0.5) {
                // 出UP角色
                result = { ...bannerData.up5star[0] };
                bannerState.isGuaranteed = false;
            } else {
                // 歪了，出常驻
                result = randomFrom(bannerData.pool5star);
                bannerState.isGuaranteed = true;
            }
        } else if (banner === 'weapon') {
            // 武器池：75%概率出UP
            if (bannerState.isWeaponEpitomized || Math.random() < 0.75) {
                result = { ...randomFrom(bannerData.up5star) };
                bannerState.isWeaponEpitomized = false;
            } else {
                result = randomFrom(bannerData.pool5star);
                bannerState.isWeaponEpitomized = true;
            }
        } else {
            // 常驻池
            result = randomFrom(bannerData.pool5star);
        }
    } else if (roll < rate5 + rate4 || bannerState.pity4 >= 10) {
        // 4星
        rarity = 4;
        bannerState.pity4 = 0;
        if (banner === 'character' && bannerData.up4star.length > 0 && Math.random() < 0.5) {
            result = randomFrom(bannerData.up4star);
        } else if (banner === 'weapon' && bannerData.up4star.length > 0 && Math.random() < 0.5) {
            // 武器池4星UP（原神中武器池也有4星UP）
            result = randomFrom(bannerData.up4star);
        } else {
            // 4星角色和武器混合
            const pool4 = [...bannerData.pool4star];
            result = randomFrom(pool4);
        }
    } else {
        // 3星
        rarity = 3;
        result = randomFrom(bannerData.pool3star);
    }

    // 记录
    const entry = {
        ...result,
        rarity,
        banner,
        time: Date.now(),
        isNew: !state.collected.has(result.name),
        isGuaranteedFurina: rarity === 5 && banner === 'character' && result.name === '芙宁娜' && wasGuaranteed,
    };
    state.collected.add(result.name);
    state.history.unshift(entry);

    return entry;
}

function randomFrom(arr) {
    return { ...arr[Math.floor(Math.random() * arr.length)] };
}

// ==================== 抽卡逻辑 ====================

function doGacha(count) {
    const cost = count * 160;
    if (state.primogems < cost) {
        showNotEnoughPrimogems();
        return;
    }

    state.primogems -= cost;
    saveState();
    updateUI();

    // 禁用按钮
    setButtonsDisabled(true);

    // 执行抽卡
    const results = [];
    for (let i = 0; i < count; i++) {
        results.push(pullOne(state.currentBanner));
    }

    // 检查是否有5星
    const has5Star = results.some(r => r.rarity === 5);

    // 播放动画
    playGachaAnimation(results, count, () => {
        showResults(results);
        saveState();
        updateUI();
        setButtonsDisabled(false);
    });
}

// ==================== 动画控制 ====================

let animationCallback = null;
let animationCompleted = false;
let videoQueue = [];
let currentVideoIndex = 0;

// 检查是否有保底芙宁娜
function hasGuaranteedFurina(results) {
    for (const result of results) {
        if (result.isGuaranteedFurina) {
            return true;
        }
    }
    return false;
}

// 根据抽卡结果选择视频
function getVideoPath(results, count) {
    // 计算最高稀有度
    let highestRarity = 3;
    for (const result of results) {
        if (result.rarity > highestRarity) {
            highestRarity = result.rarity;
        }
    }

    if (count === 1) {
        if (highestRarity === 5) return 'video/单抽出金.mp4';
        if (highestRarity === 4) return 'video/单抽出紫.mp4';
        return 'video/单抽出蓝.mp4'; // 最高稀有度是3
    } else { // count === 10
        if (highestRarity === 5) return 'video/十连出金.mp4';
        // 十连出紫视频（即使最高稀有度是3也使用这个）
        return 'video/十连出紫.mp4';
    }
}

function playGachaAnimation(results, count, callback) {
    const animEl = document.getElementById('gacha-animation');
    const video = document.getElementById('gacha-video');
    const placeholder = document.getElementById('video-placeholder');

    // 清除之前的播放函数引用
    window.currentPlayNextVideo = null;

    // 构建视频队列
    videoQueue = [];

    // 第一个视频：正常的抽卡动画
    const normalVideoPath = getVideoPath(results, count);
    videoQueue.push(normalVideoPath);

    // 如果抽到保底芙宁娜，添加专属动画
    if (hasGuaranteedFurina(results)) {
        videoQueue.push('video/fufu.mp4');
    }

    // 初始化状态
    animationCallback = callback;
    animationCompleted = false;
    currentVideoIndex = 0;

    animEl.classList.remove('hidden');

    // 开始播放队列中的第一个视频
    playNextVideo();

    // 播放队列中的下一个视频
    function playNextVideo() {
        if (currentVideoIndex >= videoQueue.length) {
            // 所有视频播放完毕
            if (animationCallback && !animationCompleted) {
                animationCompleted = true;
                animationCallback();
                animationCallback = null;
            }
            window.currentPlayNextVideo = null;
            animEl.classList.add('hidden');
            return;
        }

        const videoPath = videoQueue[currentVideoIndex];
        currentVideoIndex++;

        // 清除之前的事件监听器
        video.onerror = null;
        video.onended = null;

        // 设置视频源
        video.src = videoPath;

        // 尝试播放视频
        video.style.display = 'block';
        placeholder.style.display = 'none';
        video.currentTime = 0;
        video.play().catch(() => {
            // 视频播放失败，显示占位
            video.style.display = 'none';
            placeholder.style.display = 'flex';
            // 根据是否有5星决定延迟时间（只对第一个视频有效）
            const has5Star = results.some(r => r.rarity === 5);
            setTimeout(() => {
                // 跳过当前视频，播放下一个
                playNextVideo();
            }, has5Star ? 3000 : 2000);
        });

        // 视频播放结束
        video.onended = () => {
            // 播放下一个视频
            playNextVideo();
        };
    }

    // 暴露播放函数供跳过按钮使用
    window.currentPlayNextVideo = playNextVideo;
}

function skipAnimation() {
    const video = document.getElementById('gacha-video');
    video.pause();

    // 如果正在播放最后一个视频，且是专属动画（队列长度>1），不允许跳过
    if (currentVideoIndex === videoQueue.length && videoQueue.length > 1) {
        // 恢复播放当前视频（专属动画）
        video.play().catch(() => {});
        return;
    }

    // 如果还有下一个视频，播放它
    if (currentVideoIndex < videoQueue.length && window.currentPlayNextVideo) {
        window.currentPlayNextVideo();
        return;
    }

    // 没有更多视频或播放函数不存在，结束动画
    if (animationCallback && !animationCompleted) {
        animationCompleted = true;
        animationCallback();
        animationCallback = null;
    }
    document.getElementById('gacha-animation').classList.add('hidden');
}

// ==================== 结果展示 ====================

function showResults(results) {
    const screen = document.getElementById('result-screen');
    const container = document.getElementById('result-container');
    container.innerHTML = '';

    const has5Star = results.some(r => r.rarity === 5);

    // 如果有5星，先闪金光
    if (has5Star) {
        const flash = document.createElement('div');
        flash.className = 'golden-flash';
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 1000);
    }

    results.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = `result-card star${item.rarity}`;
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="card-bg star${item.rarity}"></div>
            <div class="card-content">
                <div class="card-icon">${item.icon}</div>
                <div class="card-name">${item.name}</div>
                <div class="card-type">${item.type}${item.element ? ' · ' + item.element : ''}</div>
                ${item.isNew ? '<div class="card-new">新</div>' : ''}
            </div>
            <div class="card-stars">${'★'.repeat(item.rarity)}</div>
        `;

        container.appendChild(card);
    });

    screen.classList.remove('hidden');
}

function closeResult() {
    document.getElementById('result-screen').classList.add('hidden');
}

// ==================== UI 更新 ====================

function updateUI() {
    document.getElementById('primogem-count').textContent = state.primogems.toLocaleString();
    document.getElementById('total-recharge-count').textContent = '￥' + state.totalRecharge.toLocaleString();

    // 获取当前卡池状态
    const bannerState = state.bannerStates[state.currentBanner] || state.bannerStates.character;

    // 显示当前卡池的5星保底计数
    document.getElementById('pity-counter').textContent = bannerState.pity5 || 0;

    const pityType = document.getElementById('pity-type');
    if (state.currentBanner === 'character') {
        if (bannerState.isGuaranteed) {
            pityType.textContent = '大保底';
            pityType.classList.add('guaranteed');
        } else {
            pityType.textContent = '小保底';
            pityType.classList.remove('guaranteed');
        }
    } else if (state.currentBanner === 'weapon') {
        pityType.textContent = bannerState.isWeaponEpitomized ? '定轨' : '非定轨';
        pityType.classList.toggle('guaranteed', bannerState.isWeaponEpitomized);
    } else {
        pityType.textContent = '常驻';
        pityType.classList.remove('guaranteed');
    }

    // 更新卡池标题
    const banner = BANNERS[state.currentBanner];
    document.getElementById('banner-title').textContent = banner.name;
    document.getElementById('banner-subtitle').textContent = banner.subtitle;

    // 更新卡池标签活动状态
    document.querySelectorAll('.banner-tab').forEach(tab => {
        const isActive = tab.dataset.banner === state.currentBanner;
        tab.classList.toggle('active', isActive);
    });

    // 更新统计
    updateStats();
}

function updateStats() {
    const total = state.history.length;
    const s5 = state.history.filter(h => h.rarity === 5).length;
    const s4 = state.history.filter(h => h.rarity === 4).length;
    const s3 = state.history.filter(h => h.rarity === 3).length;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-5star').textContent = s5;
    document.getElementById('stat-4star').textContent = s4;
    document.getElementById('stat-3star').textContent = s3;
    document.getElementById('stat-5rate').textContent = total > 0 ? ((s5 / total) * 100).toFixed(1) + '%' : '0%';
}

function setButtonsDisabled(disabled) {
    document.getElementById('btn-single').disabled = disabled;
    document.getElementById('btn-multi').disabled = disabled;
}

function showNotEnoughPrimogems() {
    alert('您的原石不足，请充值');
    const btn = document.getElementById('btn-single');
    btn.style.animation = 'shake 0.3s';
    setTimeout(() => btn.style.animation = '', 300);

    // 简单闪烁原石数字
    const primogemEl = document.getElementById('primogem-count');
    primogemEl.style.color = '#ff4444';
    setTimeout(() => primogemEl.style.color = '', 500);
}


// ==================== 历史记录 ====================

function toggleHistory() {
    const panel = document.getElementById('history-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
        renderHistory();
    }
}

function renderHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = '';

    if (state.history.length === 0) {
        list.innerHTML = '<div style="text-align:center; color:#666; padding:40px;">暂无抽卡记录</div>';
        return;
    }

    // 按时间倒序显示
    state.history.slice(0, 200).forEach((entry, index) => {
        const div = document.createElement('div');
        div.className = `history-entry star${entry.rarity}`;

        const time = new Date(entry.time);
        const timeStr = `${time.getMonth() + 1}/${time.getDate()} ${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;

        const bannerName = BANNERS[entry.banner]?.name || '';

        div.innerHTML = `
            <span class="entry-icon">${entry.icon}</span>
            <div class="entry-info">
                <div class="entry-name">${entry.name}</div>
                <div class="entry-meta">${bannerName} · ${timeStr}</div>
            </div>
            <div class="entry-rarity">${'★'.repeat(entry.rarity)}</div>
        `;

        list.appendChild(div);
    });
}

// ==================== 星空背景 ====================

function initStarCanvas() {
    const canvas = document.getElementById('star-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // 生成星星
    const stars = [];
    const STAR_COUNT = 150;
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random() * 0.5 + 0.3,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            twinklePhase: Math.random() * Math.PI * 2,
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 深色渐变背景
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.7
        );
        gradient.addColorStop(0, '#0f0f2e');
        gradient.addColorStop(0.5, '#0a0a1e');
        gradient.addColorStop(1, '#050510');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 绘制星星
        const time = Date.now() * 0.001;
        stars.forEach(star => {
            const twinkle = Math.sin(time * star.twinkleSpeed * 10 + star.twinklePhase) * 0.3 + 0.7;
            const alpha = star.opacity * twinkle;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`;
            ctx.fill();

            // 星芒
            if (star.size > 1.5) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(200, 220, 255, ${alpha * 0.1})`;
                ctx.fill();
            }

            // 缓慢移动
            star.y += star.speed * 0.3;
            if (star.y > canvas.height + 5) {
                star.y = -5;
                star.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ==================== 补充原石功能（测试用） ====================

function recharge648() {
    if (!confirm('确认支付648元购买8080原石吗？')) {
        return;
    }

    state.primogems += 8080;
    state.totalRecharge += 648;
    saveState();
    updateUI();

    // 显示成功提示
    alert(`充值成功！获得8080原石。\n累计充值：￥${state.totalRecharge}`);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
        state.primogems += 1600;
        saveState();
        updateUI();
    }
});


// ==================== 视频支持检查 ====================

function checkVideoSupport() {
    // 检查浏览器是否支持视频播放
    const video = document.createElement('video');
    const canPlay = video.canPlayType && video.canPlayType('video/mp4');
    return {
        supported: !!canPlay,
        format: 'mp4',
        error: !canPlay ? '浏览器不支持MP4视频播放' : null
    };
}

// ==================== 移动设备检测和横屏提示 ====================

// 检测是否为移动设备
function isMobileDevice() {
    // 检查屏幕宽度
    const isSmallScreen = window.innerWidth <= 768;

    // 检查是否支持触摸
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // 检查用户代理
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobileUserAgent = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(userAgent);

    return (isSmallScreen && hasTouch) || isMobileUserAgent;
}

// 检测是否为竖屏
function isPortrait() {
    return window.innerHeight > window.innerWidth;
}

// 显示横屏提示
function showOrientationAlert() {
    const alertEl = document.getElementById('orientation-alert');
    if (alertEl) {
        alertEl.classList.remove('hidden');
        // 隐藏主界面
        document.getElementById('main-screen').style.display = 'none';
    }
}

// 隐藏横屏提示
function hideOrientationAlert() {
    const alertEl = document.getElementById('orientation-alert');
    if (alertEl) {
        alertEl.classList.add('hidden');
        // 显示主界面
        document.getElementById('main-screen').style.display = 'flex';
    }
}

// 继续使用竖屏
function continueInPortrait() {
    // 用户选择继续使用竖屏，隐藏提示
    hideOrientationAlert();
    // 保存用户选择，避免重复提示（可选）
    localStorage.setItem('skipOrientationAlert', 'true');
}

// 检查并处理屏幕方向
function checkOrientation() {
    // 如果用户之前选择跳过提示，则不再显示
    if (localStorage.getItem('skipOrientationAlert') === 'true') {
        return;
    }

    if (isMobileDevice() && isPortrait()) {
        showOrientationAlert();
    } else {
        hideOrientationAlert();
    }
}

// 屏幕方向变化监听
function initOrientationListener() {
    // 初始检查
    checkOrientation();

    // 监听窗口大小变化（包括方向变化）
    window.addEventListener('resize', checkOrientation);

    // 监听设备方向变化（移动设备专用）
    if (window.screen.orientation) {
        window.screen.orientation.addEventListener('change', checkOrientation);
    } else if (window.onorientationchange) {
        window.addEventListener('orientationchange', checkOrientation);
    }
}

// ==================== 初始化 ====================

document.addEventListener('DOMContentLoaded', () => {
    initStarCanvas();
    loadState();

    // 初始化屏幕方向检测和提示
    initOrientationListener();

    // 检查视频支持
    const support = checkVideoSupport();
    console.log('Video support result:', support);

    // ==================== 卡池切换 ====================
    document.querySelectorAll('.banner-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.banner-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.currentBanner = tab.dataset.banner;
            // 切换卡池重置保底计数会不同，但原神是分开计算的，这里简化
            updateUI();
            saveState();
        });
    });
});
