let currentUser="";
let currentRole="";

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function login(){

let u=document.getElementById("username").value;
let p=document.getElementById("password").value;
let role=document.getElementById("role").value;

if(role==="Admin" && u==="abhiram" && p==="admin123"){
currentUser=u;
currentRole="admin";
showPage("admin");
loadAdminTable();
}

else if(role==="Student" && u==="student1" && p==="123"){
currentUser=u;
currentRole="user";
showPage("dashboard");
}

else{
alert("Invalid credentials");
}

}

function submitComplaint(){

let category=document.getElementById("category").value;
let desc=document.getElementById("desc").value;
let file=document.getElementById("image").files[0];

let reader=new FileReader();

reader.onload=function(){

let complaints=JSON.parse(localStorage.getItem("complaints")||"[]");

let obj={
id:Date.now(),
user:currentUser,
category:category,
desc:desc,
image:reader.result,
status:"Pending"
};

complaints.push(obj);

localStorage.setItem("complaints",JSON.stringify(complaints));

alert("Complaint Submitted");

showPage("dashboard");

};

if(file) reader.readAsDataURL(file);
else reader.onload();

}

function loadUserTable(){

let complaints=JSON.parse(localStorage.getItem("complaints")||"[]");

let table=document.getElementById("userTable");

table.innerHTML="<tr><th>ID</th><th>Category</th><th>Status</th></tr>";

complaints.forEach(c=>{
if(c.user===currentUser){

table.innerHTML+=`
<tr>
<td>${c.id}</td>
<td>${c.category}</td>
<td>${c.status}</td>
</tr>
`;

}

});

}

function loadAdminTable(){

let complaints=JSON.parse(localStorage.getItem("complaints")||"[]");

let table=document.getElementById("adminTable");

table.innerHTML="<tr><th>ID</th><th>User</th><th>Category</th><th>Description</th><th>Image</th><th>Status</th><th>Change</th><th>Delete</th></tr>";

complaints.forEach((c,i)=>{

table.innerHTML+=`
<tr>
<td>${c.id}</td>
<td>${c.user}</td>
<td>${c.category}</td>
<td>${c.desc}</td>
<td><img src="${c.image}"></td>
<td>${c.status}</td>

<td>
<select onchange="updateStatus(${i},this.value)">
<option ${c.status=="Pending"?"selected":""}>Pending</option>
<option ${c.status=="In Progress"?"selected":""}>In Progress</option>
<option ${c.status=="Resolved"?"selected":""}>Resolved</option>
</select>
</td>

<td>
<button class="deleteBtn" onclick="deleteComplaint(${i})">Delete</button>
</td>

</tr>
`;

});

}

function updateStatus(index,val){

let complaints=JSON.parse(localStorage.getItem("complaints"));

complaints[index].status=val;

localStorage.setItem("complaints",JSON.stringify(complaints));

loadAdminTable();

}

function deleteComplaint(index){

let complaints=JSON.parse(localStorage.getItem("complaints"));

complaints.splice(index,1);

localStorage.setItem("complaints",JSON.stringify(complaints));

loadAdminTable();

}