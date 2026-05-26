/**
 * 主脚本 - 站点运行时间、日历、进度条等
 */
(function() {
    // === 站点运行时间 ===
    const startDate = new Date('2026-01-01T00:00:00');
    function updateRunTime() {
        const el = document.getElementById('run-time');
        if (!el) return;
        const now = new Date();
        const diff = now - startDate;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        el.textContent = `本站已运行 ${days}天${hours}时${minutes}分${seconds}秒`;
    }
    setInterval(updateRunTime, 1000);
    updateRunTime();
    
    // === 底部运行时间 ===
    const footerRunTime = document.getElementById('footer-run-time');
    if (footerRunTime) {
        footerRunTime.textContent = startDate.toLocaleDateString();
        setInterval(() => {
            const now = new Date();
            const diff = now - startDate;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            footerRunTime.textContent = startDate.toLocaleDateString() + ' · 已运行 ' + days + ' 天';
        }, 60000);
    }

    // === 日历 ===
    function renderCalendar() {
        const el = document.getElementById('calendar-body');
        if (!el) return;
        
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        
        document.getElementById('calendar-month').textContent = `${year}年${month + 1}月`;
        
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = now.getDate();
        
        let html = '<tr>';
        for (let i = 0; i < firstDay; i++) {
            html += '<td></td>';
        }
        for (let d = 1; d <= daysInMonth; d++) {
            if ((d + firstDay - 1) % 7 === 0 && d > 1) html += '</tr><tr>';
            const isToday = d === today ? ' class="today"' : '';
            html += `<td${isToday}>${d}</td>`;
        }
        html += '</tr>';
        el.innerHTML = html;
    }
    renderCalendar();

    // === 年度/月度/本周进度条 ===
    function updateProgressBars() {
        const now = new Date();
        const year = now.getFullYear();
        
        // 年度进度
        const startOfYear = new Date(year, 0, 1);
        const endOfYear = new Date(year + 1, 0, 1);
        const yearProgress = ((now - startOfYear) / (endOfYear - startOfYear)) * 100;
        setBar('year-progress', Math.round(yearProgress));
        document.getElementById('year-label').textContent = `${Math.round(yearProgress)}%`;

        // 月度进度
        const startOfMonth = new Date(year, now.getMonth(), 1);
        const endOfMonth = new Date(year, now.getMonth() + 1, 1);
        const monthProgress = ((now - startOfMonth) / (endOfMonth - startOfMonth)) * 100;
        setBar('month-progress', Math.round(monthProgress));
        document.getElementById('month-label').textContent = `${Math.round(monthProgress)}%`;

        // 本周进度
        const dayOfWeek = now.getDay() || 7;
        const weekProgress = ((dayOfWeek - 1) / 7) * 100;
        setBar('week-progress', Math.round(weekProgress));
        document.getElementById('week-label').textContent = `${Math.round(weekProgress)}%`;
    }
    
    function setBar(id, percent) {
        const el = document.getElementById(id);
        if (el) el.style.width = percent + '%';
    }
    updateProgressBars();
})();
