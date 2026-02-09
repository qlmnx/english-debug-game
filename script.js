// Ждем загрузки всей страницы
document.addEventListener('DOMContentLoaded', function() {
    // Находим все нужные элементы
    const debugBtn = document.getElementById('debug-btn');
    const nextLevelBtn = document.getElementById('next-level');
    const resultPanel = document.getElementById('result');
    const bugCount = document.getElementById('bug-count');
    const fix1 = document.getElementById('fix1');
    const fix2 = document.getElementById('fix2');
    const lineCol = document.getElementById('line-col');
    
    // Начальное количество багов
    let bugsRemaining = 2;
    
    // Функция обновления счетчика багов
    function updateBugCount() {
        bugCount.textContent = `🐛 ${bugsRemaining} bug${bugsRemaining !== 1 ? 's' : ''} remaining`;
    }
    
    // Функция имитации движения курсора (как в реальном редакторе)
    function simulateTyping() {
        let line = 1;
        let col = 1;
        
        // Обновляем позицию каждые 500мс
        setInterval(() => {
            col += Math.floor(Math.random() * 3);
            if (col > 40) {
                col = 1;
                line++;
                if (line > 5) line = 1;
            }
            lineCol.textContent = `Ln ${line}, Col ${col}`;
        }, 500);
    }
    
    // Функция показа подсказки
    function showTooltip(text, element) {
        // Удаляем старую подсказку если есть
        const oldTooltip = document.querySelector('.tooltip');
        if (oldTooltip) oldTooltip.remove();
        
        // Создаем новую подсказку
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        
        // Добавляем на страницу
        document.body.appendChild(tooltip);
        
        // Позиционируем подсказку
        const rect = element.getBoundingClientRect();
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
        tooltip.style.left = rect.left + 'px';
        
        // Удаляем подсказку при уходе мыши
        element.addEventListener('mouseleave', function() {
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.remove();
                }
            }, 500);
        }, { once: true });
    }
    
    // Обработчик кнопки DEBUG
    debugBtn.addEventListener('click', function() {
        // Получаем выбранные значения
        const fix1Value = fix1.value;
        const fix2Value = fix2.value;
        
        let correct = 0;
        
        // Проверка 1: точка с запятой
        if (fix1Value === 'correct') {
            correct++;
            document.querySelectorAll('.bug-item')[0].style.opacity = '0.5';
            document.querySelectorAll('.problem')[0].style.borderLeftColor = '#73c991';
        } else if (fix1Value === 'wrong') {
            // Анимация ошибки
            fix1.style.borderColor = '#f14c4c';
            setTimeout(() => {
                fix1.style.borderColor = '#555';
            }, 500);
        }
        
        // Проверка 2: формат числа
        if (fix2Value === 'correct') {
            correct++;
            document.querySelectorAll('.bug-item')[1].style.opacity = '0.5';
            document.querySelectorAll('.problem')[1].style.borderLeftColor = '#73c991';
        } else if (fix2Value === 'wrong') {
            fix2.style.borderColor = '#f14c4c';
            setTimeout(() => {
                fix2.style.borderColor = '#555';
            }, 500);
        }
        
        // Если не все выбрано
        if (!fix1Value || !fix2Value) {
            alert('⚠️ Please select fixes for both bugs!');
            return;
        }
        
        // Обновляем счетчик
        bugsRemaining = 2 - correct;
        updateBugCount();
        
        // Если все исправлено
        if (correct === 2) {
            // Меняем кнопку
            debugBtn.disabled = true;
            debugBtn.innerHTML = '<i class="fas fa-check"></i> ALL BUGS FIXED';
            debugBtn.style.background = '#73c991';
            
            // Показываем результат через задержку
            setTimeout(() => {
                resultPanel.classList.remove('hidden');
                // Плавная прокрутка к результату
                resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Анимация иконки успеха
                const successIcon = document.querySelector('.success-message i');
                successIcon.style.transform = 'scale(1.3)';
                successIcon.style.transition = 'transform 0.3s';
                
                setTimeout(() => {
                    successIcon.style.transform = 'scale(1)';
                }, 300);
                
            }, 1000);
        } else {
            // Анимация ошибки на кнопке
            debugBtn.style.background = '#f14c4c';
            setTimeout(() => {
                debugBtn.style.background = '#0e639c';
            }, 300);
        }
    });
    
    // Обработчик кнопки следующего уровня
    nextLevelBtn.addEventListener('click', function() {
        // В реальном проекте здесь будет переход
        alert('🎉 Level completed! Next level would load here.\n\nIn a real game, this would go to "functions.js" level.');
        
        // Пример перехода (раскомментировать когда будут другие уровни):
        // window.location.href = 'level2.html';
    });
    
    // Подсказки при наведении на select
    fix1.addEventListener('mouseenter', function() {
        showTooltip('JavaScript statements often end with semicolons (;).', this);
    });
    
    fix2.addEventListener('mouseenter', function() {
        showTooltip('In code, numbers are always written as digits: 25, not "twenty five".', this);
    });
    
    // Подсказки при фокусе (для клавиатуры)
    fix1.addEventListener('focus', function() {
        showTooltip('JavaScript statements often end with semicolons (;).', this);
    });
    
    fix2.addEventListener('focus', function() {
        showTooltip('In code, numbers are always written as digits: 25, not "twenty five".', this);
    });
    
    // Удаление подсказки при клике вне
    document.addEventListener('click', function(event) {
        if (!event.target.closest('select')) {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) tooltip.remove();
        }
    });
    
    // Запускаем все функции при загрузке
    simulateTyping();
    updateBugCount();
    
    // Добавляем звук при клике (опционально)
    debugBtn.addEventListener('click', function() {
        // Создаем звук без использования внешних файлов
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log("Audio not supported");
        }
    });
});