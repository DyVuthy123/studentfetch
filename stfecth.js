fetch('https://dyvuthy123.github.io/student/student.json')
  .then(res => res.json())
  .then(data => {
    let show = '';

    data.forEach((item) => {
      const student = item.student;

      show +=`
        <div class="card student-card ">
          <img src="${item.photo}" alt="${student.name}">
          <div class="card-body">
            <h5>${student.name}</h5>
            <p><strong>ID:</strong> ${student.student_id}</p>
            <p><strong>Gender:</strong> ${student.gender}</p>
            <p><strong>DOB:</strong> ${student.dob}</p>
            <p><strong>Email:</strong> ${student.email}</p>
            <p><strong>Phone:</strong> ${student.phone}</p>
            <p><strong>Major:</strong> ${student.academic.major}</p>
            <p><strong>GPA:</strong> ${student.academic.gpa}</p>
            <p><strong>Courses:</strong> ${student.academic.courses.map(c => c.name).join(', ')}</p>
            <p><strong>Attendance:</strong> ${Object.entries(student.attendance).map(([day, status]) => `${day}: ${status}`).join(', ')}</p>
            <p><strong>Finance:</strong> Paid $${student.finance.paid} / Balance $${student.finance.balance}</p>
          </div>
        </div>
      `;
    });

    // បញ្ចូល HTML ទៅ container
    document.getElementById('student').innerHTML = show;
  })
  .catch(err => console.error('Error fetching data:', err));