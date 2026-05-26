/**
 * 顶部滚动进度条
 */
(function() {
    const bar = document.createElement('div');
    bar.id = 'top-progress';
    document.body.prepend(bar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = progress + '%';
    });
})();
