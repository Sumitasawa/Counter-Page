let count = 0;

const countEL = document.getElementById("count");
const errorEL = document.getElementById("error");
const clearBtn = document.getElementById("clear");


clearBtn.style.display = "none";

document.getElementById("increment").addEventListener('click', () => {
    count++;
    updateUI();
});

document.getElementById("decrement").addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateUI();
    } else {
        errorEL.textContent = "Error : Cannot go below 0";
    }
});

clearBtn.addEventListener('click', () => {
    count = 0;
    updateUI();
});

function updateUI() {
    countEL.textContent = count;
    errorEL.textContent = "";
    clearBtn.style.display = count > 0 ? "inline-block" : "none";
}
