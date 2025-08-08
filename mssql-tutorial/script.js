document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for sidebar links
    document.querySelectorAll('.sidebar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add copy-to-clipboard functionality to buttons
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', () => {
            const codeElement = button.nextElementSibling;
            if (codeElement && codeElement.tagName === 'CODE') {
                const code = codeElement.innerText;
                navigator.clipboard.writeText(code).then(() => {
                    button.innerText = '已复制!';
                    button.style.backgroundColor = '#28a745'; // Green for success
                    setTimeout(() => {
                        button.innerText = '复制';
                        button.style.backgroundColor = '#0078D4'; // Revert color
                    }, 2000);
                }).catch(err => {
                    console.error('无法复制到剪贴板', err);
                    button.innerText = '失败';
                    button.style.backgroundColor = '#dc3545'; // Red for error
                     setTimeout(() => {
                        button.innerText = '复制';
                        button.style.backgroundColor = '#0078D4'; // Revert color
                    }, 2000);
                });
            }
        });
    });
});
