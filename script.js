document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault(); 
  
    
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let college = document.getElementById("college").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
  
    
    if (!name || !age || !phone || !college || !email || !message) {
      alert("Please fill out all fields!");
      return;
    }
  
    
    localStorage.setItem("userName", name);
    localStorage.setItem("userAge", age);
    localStorage.setItem("userPhone", phone);
    localStorage.setItem("userCollege", college);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userMessage", message);
  
    
    sessionStorage.setItem("userName", name);
    sessionStorage.setItem("userEmail", email);
  
    
    document.cookie = `userName=${name}; max-age=86400; path=/`;
  
    
    document.getElementById("formContainer").style.display = "none";
    document.getElementById("thankYouMessage").style.display = "block";
  });
  