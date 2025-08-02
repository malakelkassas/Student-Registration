
var FullName = document.getElementById("FullName");
var Email = document.getElementById("Email");
var Phone = document.getElementById("Phone");
var Grade = document.getElementById("Grade");
var Section = document.getElementById("Section");
var TableBody = document.getElementById("studentTableBody");
var minBtn=document.getElementById("minBtn")
var StudentList=[]
var Update;
var incase="Create"

if(localStorage.getItem("Student")!=null){
    StudentList=JSON.parse(localStorage.getItem("Student"))
    displayRegistration();
}else{
    StudentList=[];
}

function add() {
        var Student = {
        name: FullName.value,
        email: Email.value,
        phone: Phone.value,
        grade: Grade.value,
        section: Section.value,
    }
    if (incase==="Create") {
        StudentList.push(Student);
        displayRegistration();
    localStorage.setItem("Student",JSON.stringify(StudentList));
    }else{
        StudentList[Ubdate]=Student
        displayRegistration();
        incase="Create";
        minBtn.innerText="Add";
        localStorage.setItem("Student",JSON.stringify(StudentList));
    }
    clearRegistration()
    console.log(StudentList);
    
} 

function displayRegistration() {
    var cartona=``;
    for (var i = 0; i < StudentList.length; i++){
        cartona+=`<tr>
            <td>${i+1}</td>
            <td>${StudentList[i].name}</td>
            <td>${StudentList[i].email}</td>
            <td>${StudentList[i].phone}</td>
            <td>${StudentList[i].grade}</td>
            <td>${StudentList[i].section}</td>
            <td><button type="submit" class="btn btn-outline-warning" onclick="updateRegistration(${i})">Update</button></td>
            <td><button type="submit" class="btn btn-outline-danger" onclick="deleteRegistration(${i})">Delete</button></td>
        </tr>`
    }
    document.getElementById("Tbody").innerHTML=cartona;
}

function clearRegistration() {
    FullName.value='';
    Email.value='';
    Phone.value='';
    Grade.value='';
    Section.value='';
}

function deleteRegistration(index) {
    StudentList.splice(index,1);
    displayRegistration()
    localStorage.setItem("Student",JSON.stringify(StudentList));
}

function updateRegistration(index){
    FullName.value=StudentList[index].name;
    Email.value=StudentList[index].email;
    Phone.value=StudentList[index].phone;
    Grade.value=StudentList[index].grade;
    Section.value=StudentList[index].section;
    minBtn.innerText="Update"
    incase="update"
    Ubdate=index;
}



function searchRegistration(searchKey) {
    var cartona = ``;

    for (var i = 0; i < StudentList.length; i++) {
        let studentNameLower = StudentList[i].name.toLowerCase();
        let searchKeyLower = searchKey.toLowerCase();

        if (studentNameLower.includes(searchKeyLower)) {
            let regex = new RegExp(searchKey, 'gi');
            StudentList[i].newName = StudentList[i].name.replace(regex, 
                `<span class="text-danger fw-bolder">${searchKey}</span>`);

            cartona += `<tr>
                <td>${i + 1}</td>
                <td>${StudentList[i].newName ? StudentList[i].newName : StudentList[i].name}</td>
                <td>${StudentList[i].email}</td>
                <td>${StudentList[i].phone}</td>
                <td>${StudentList[i].grade}</td>
                <td>${StudentList[i].section}</td>
                <td><button type="submit" class="btn btn-outline-warning" onclick="updateRegistration(${i})">Update</button></td>
                <td><button type="submit" class="btn btn-outline-danger" onclick="deleteRegistration(${i})">Delete</button></td>
            </tr>`;
        }
    }

    document.getElementById("Tbody").innerHTML = cartona;
}

function validationFullName() {
    var regex = /^([A-Z][a-z]{2,20})(\s[A-Z][a-z]{2,20})*$/;
    if (regex.test(FullName.value)) {
        document.getElementById("name-error").classList.add("d-none");
    } else {
        document.getElementById("name-error").classList.remove("d-none");
    }
}
