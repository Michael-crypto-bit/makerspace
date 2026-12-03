
window.onload = function() { // checks if user is admin when loading the admin page, otherwise kicks them to login
  console.log("hi27");
  if (window.location.href.includes("adminLogin.html")) {
    if(localStorage.getItem('admin')!="true"){
      window.location.href = "login.html";
    }
}
};

// checks if the student login window is open or not, then does the according action
export const showWindow = async function(){
  const form = document.getElementById('studentLoginForm');

  const currentDisplay = window.getComputedStyle(form).display;
  if (currentDisplay === 'none' || form.style.display === '') {
      form.style.display = 'block'; 
  } else {
      form.style.display = 'none';
  }
};

//checks if the admin login window is open, then does the according action
export const showWindow2 = async function(){
  const form = document.getElementById('adminLoginForm');

  const currentDisplay = window.getComputedStyle(form).display;
  if (currentDisplay === 'none' || form.style.display === '') {
      form.style.display = 'block'; 
  } else {
      form.style.display = 'none';
  }
};