class LottoBall extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const number = this.getAttribute('number');
        const color = this.getAttribute('color');

        const ball = document.createElement('div');
        ball.style.backgroundColor = color;

        const numberSpan = document.createElement('span');
        numberSpan.textContent = number;

        const style = document.createElement('style');
        style.textContent = `
            :host {
                display: contents;
            }
            div {
                width: var(--ball-size, 60px);
                height: var(--ball-size, 60px);
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(ball);
        ball.appendChild(numberSpan);
    }
}

customElements.define('lotto-ball', LottoBall);


document.getElementById('generate-btn').addEventListener('click', () => {
    const numbersDisplay = document.getElementById('numbers-display');
    numbersDisplay.innerHTML = '';
    const numbers = new Set();

    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    sortedNumbers.forEach(number => {
        const lottoBall = document.createElement('lotto-ball');
        lottoBall.setAttribute('number', number);
        lottoBall.setAttribute('color', getBallColor(number));
        numbersDisplay.appendChild(lottoBall);
    });
});

function getBallColor(number) {
    if (number <= 10) return '#FBC400'; // Yellow
    if (number <= 20) return '#69C8F2'; // Blue
    if (number <= 30) return '#FF7171'; // Red
    if (number <= 40) return '#AAAAAA'; // Gray
    return '#B0D840'; // Green
}
