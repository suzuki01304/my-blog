/**
 * 倒计时组件 - 计算距离指定日期的天数
 */
(function() {
    // 定义倒计时事件列表
    const events = [
        { name: '🎉 端午节', date: '2026-06-19' },
        { name: '🎂 我的生日', date: '2026-10-15' },
        { name: '🎄 圣诞节', date: '2026-12-25' },
        { name: '🎆 元旦', date: '2027-01-01' },
    ];

    function calcDays(target) {
        const now = new Date();
        const targetDate = new Date(target);
        const diff = targetDate - now;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    function renderCountdowns() {
        const container = document.getElementById('countdown-container');
        if (!container) return;
        
        container.innerHTML = '';
        events.forEach(ev => {
            const days = calcDays(ev.date);
            const div = document.createElement('div');
            div.className = 'countdown-item';
            div.innerHTML = `
                <span>${ev.name}</span>
                <span class="days">${days > 0 ? days + '天' : '🎉 已到'}</span>
            `;
            container.appendChild(div);
        });
    }

    // 页面加载后执行
    if (document.getElementById('countdown-container')) {
        renderCountdowns();
    }
})();
