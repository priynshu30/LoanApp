function calculate() {
    let amount = loanAmount.value;
    let years = loanYears.value;

    let rate = amount < 5000 ? 5 : amount < 20000 ? 7 : 10;
    document.getElementById("rate").innerText = rate;

    let r = rate / 100 / 12;
    let n = years * 12;

    let emi = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    document.getElementById("emi").innerText = emi.toFixed(2);
}
