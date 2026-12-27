(() => {
    const key = 'dayorix-theme';
    const choices = ['system', 'light', 'dark'];
    let mode = 'system';
    try {
        const saved = localStorage.getItem(key);
        if (choices.includes(saved)) mode = saved;
    } catch {
        // Storage can be disabled. Theme selection still works on this page.
    }
    const root = document.documentElement;
    root.dataset.theme = mode;
    document.addEventListener('DOMContentLoaded', () => {
        const control = document.querySelector('#theme');
        control.value = mode;
        control.addEventListener('change', () => {
            root.dataset.theme = control.value;
            try {
                localStorage.setItem(key, control.value);
            } catch {
                // Keep the selected appearance until navigation.
            }
        });
    });
})();
