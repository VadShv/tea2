window.addEventListener("reactHydrated", () => {
    const timeBox = document.querySelector("#main__timebox .time");

    async function getCurrentTime(url = "/") {
        try {
            const response = await fetch(url, { cache: 'no-store' });
            
            // Проверяем наличие заголовка Date
            if (response.headers.has('Date')) {
                const serverTime = new Date(response.headers.get('Date'));

                return new Date(serverTime.getTime() + 3 * 60 * 60 * 1000);
            }

            throw new Error('Заголовок Date отсутствует');
        } catch (error) {
            console.warn('Используем локальное время:', error.message);

            return new Date();
        }
    }

    function declensionDays(days) {
        if (days % 100 >= 11 && days % 100 <= 19) return 'дней';

        const lastDigit = days % 10;

        if (lastDigit === 1) return 'день';
        if (lastDigit >= 2 && lastDigit <= 4) return 'дня';

        return 'дней';
    }

    function handleTime(currentTime) {
        const eventDate = new Date('2026-07-25T00:00:00+03:00');
            
        if (isNaN(currentTime.getTime())) {
            throw new Error('Некорректное время');
        }

        const diff = eventDate - currentTime;
            
        if (diff <= 0) {
            if(timeBox) timeBox.textContent = 'Мероприятие началось!';
            return;
        }
            
        const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
        const daysWord = declensionDays(daysLeft);
            
        if(timeBox) timeBox.textContent = `${daysLeft} ${daysWord}`;
    }

    getCurrentTime().then(handleTime);
})
