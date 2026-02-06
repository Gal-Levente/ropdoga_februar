
function muvelet(num1, num2, callback) {
    const { result } = callback(num1, num2);
    return result;
}

function muveletLetrehoz(sign) {
    if(sign == '*') return a * b;
    if(sign == '-') return a - b;
    if(sign == '+') return a + b;
}

class Gomb {
    constructor (input1, input2, jel){
        const button = document.createElement('button');
        button.innerText = "Számolás"
        document.body.appendChild(button);
        button.addEventListener('click', handleButton);
    }

    handleButton(input1, input2, jel) {
        div.innerText = muvelet(input1, input2, muveletLetrehoz(jel));
        return this.handleButton;
    }
}

export {Gomb};