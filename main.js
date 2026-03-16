const generateBtn = document.getElementById('generate-btn');
const lottoSetsContainer = document.getElementById('lotto-sets-container');

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function generateLottoSet() {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNum = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNum);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

generateBtn.addEventListener('click', () => {
    lottoSetsContainer.innerHTML = ''; // Clear previous sets
    for (let i = 0; i < 5; i++) {
        const lottoRow = document.createElement('div');
        lottoRow.className = 'lotto-set-row';

        const label = document.createElement('span');
        label.className = 'lotto-set-label';
        label.textContent = `로또 ${i + 1}`;

        const lottoSet = generateLottoSet();
        const lottoSetDiv = document.createElement('div');
        lottoSetDiv.className = 'lotto-numbers';

        lottoSet.forEach(number => {
            const numberSpan = document.createElement('span');
            numberSpan.className = 'number';
            numberSpan.textContent = number;
            const bgColor = getRandomColor();
            numberSpan.style.backgroundColor = bgColor;
            const brightness = parseInt(bgColor.substring(1), 16);
            const textBrightness = ((brightness >> 16) & 0xff) * 0.299 + ((brightness >> 8) & 0xff) * 0.587 + (brightness & 0xff) * 0.114;
            numberSpan.style.color = textBrightness > 125 ? '#000000' : '#ffffff';
            lottoSetDiv.appendChild(numberSpan);
        });

        lottoRow.appendChild(label);
        lottoRow.appendChild(lottoSetDiv);
        lottoSetsContainer.appendChild(lottoRow);
    }
});
