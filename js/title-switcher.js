/**
 * 网页标题切换 - 离开/回到页面时动态切换标题
 */
(function() {
    const originalTitle = document.title;
    const leaveTitle = '😢 你去哪了？快回来...';
    const backTitle = '👋 欢迎回来！';

    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.title = leaveTitle;
        } else {
            document.title = backTitle;
            setTimeout(() => { document.title = originalTitle; }, 2000);
        }
    });
})();
