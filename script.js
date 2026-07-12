let string = "" ;

let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e)=>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML == 'C'){
            string = "";
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == '⌫') {
            string = string.slice(0, -1);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == '%') {

            let expression = string;
        
            // Find operator
            let match = expression.match(/(.+)([+\-×÷*/])(.+)/);
        
            if (match) {
        
                let first = parseFloat(match[1]);
                let operator = match[2];
                let second = parseFloat(match[3]);
        
                if (operator == '+' || operator == '-') {
                    second = (first * second) / 100;
                } 
                else if (operator == '×' || operator == '*' || operator == '÷' || operator == '/') {
                    second = second / 100;
                }
        
                string = first + operator + second;
        
            } else {
        
                // Single number percentage
                string = (parseFloat(string) / 100).toString();
        
            }
        
            document.querySelector('input').value = string;
        }

        else{
        console.log(e.target)
        string = string + e.target.innerHTML;
        document.querySelector('input').value = string;
    }
    })
})

