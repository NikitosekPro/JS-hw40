const API_URL = 'students.json';

const getBtn = document.getElementById('getStudents');
const tableBody = document.querySelector('#studentsTable tbody');
const form = document.getElementById('addStudentForm');

getBtn.addEventListener('click', getStudents);

// 7.2 — GET /students
async function getStudents() {
    try {
        const res = await fetch(API_URL);
        const students = await res.json();

        tableBody.innerHTML = '';
        students.forEach(st => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${st.id}</td>
                <td><input type="text" value="${st.name}" class="name-input"></td>
                <td><input type="text" value="${st.surname}" class="surname-input"></td>
                <td><input type="number" value="${st.age}" class="age-input"></td>
                <td>
                    <button class="update-btn" data-id="${st.id}">Оновити</button>
                    <button class="delete-btn" data-id="${st.id}">Видалити</button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        document.querySelectorAll('.update-btn').forEach(btn =>
            btn.addEventListener('click', updateStudent)
        );
        document.querySelectorAll('.delete-btn').forEach(btn =>
            btn.addEventListener('click', deleteStudent)
        );
    } catch (err) {
        console.error('GET error:', err);
    }
}

// 7.3 — POST /students
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const student = {
        name: form.name.value,
        surname: form.surname.value,
        age: parseInt(form.age.value)
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });
        form.reset();
        await getStudents();
    } catch (err) {
        console.error('POST error:', err);
    }
});

// 7.4 — PUT /students/:id
async function updateStudent(e) {
    const id = e.target.dataset.id;
    const row = e.target.closest('tr');
    const updatedData = {
        name: row.querySelector('.name-input').value,
        surname: row.querySelector('.surname-input').value,
        age: parseInt(row.querySelector('.age-input').value)
    };

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });
        await getStudents();
    } catch (err) {
        console.error('PUT error:', err);
    }
}

// 7.5 — DELETE /students/:id
async function deleteStudent(e) {
    const id = e.target.dataset.id;
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        await getStudents();
    } catch (err) {
        console.error('DELETE error:', err);
    }
}
