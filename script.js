let totalCount = 8;
let interviewCount = 0;
let rejectedCount = 0;


function handleStatus(button, status) {
    const card = button.closest('.job-card');
    const badge = card.querySelector('.badge');
    const allButtons = card.querySelectorAll('.btn-group button');
    const oldStatus = badge.innerText;

    if (oldStatus === status) return;

    
    if (oldStatus === 'INTERVIEW') interviewCount--;
    if (oldStatus === 'REJECTED') rejectedCount--;

    badge.innerText = status;
    allButtons.forEach(btn => btn.classList.remove('active-int', 'active-rej'));

    if (status === 'INTERVIEW') {
        interviewCount++;
        button.classList.add('active-int');
        badge.style.background = "#e6fffa"; badge.style.color = "#2c7a7b";
    } else {
        rejectedCount++;
        button.classList.add('active-rej');
        badge.style.background = "#fff5f5"; badge.style.color = "#c53030";
    }

    updateDisplay();
}


function deleteCard(btn) {
    const card = btn.closest('.job-card');
    const status = card.querySelector('.badge').innerText;
    
    if (status === 'INTERVIEW') interviewCount--;
    if (status === 'REJECTED') rejectedCount--;
    
    totalCount--;
    card.remove();
    updateDisplay();
}


function updateDisplay() {
    document.getElementById('total-count').innerText = totalCount;
    document.getElementById('interview-count').innerText = interviewCount;
    document.getElementById('rejected-count').innerText = rejectedCount;
    document.getElementById('job-count-num').innerText = totalCount;

    
    const jobContainer = document.getElementById('job-container');
    const emptyMessage = document.getElementById('empty-message');

    if (totalCount === 0) {
        jobContainer.style.display = 'none'; 
        emptyMessage.style.display = 'flex'; 
    } else {
        jobContainer.style.display = 'block';
        emptyMessage.style.display = 'none';
    }
}

const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filterValue = tab.innerText.toUpperCase();
        const allCards = document.querySelectorAll('.job-card');

        allCards.forEach(card => {
            const cardStatus = card.querySelector('.badge').innerText.toUpperCase();
            if (filterValue === 'ALL') {
                card.style.display = 'block';
            } else if (cardStatus === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});