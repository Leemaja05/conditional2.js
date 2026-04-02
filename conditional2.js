const login = (username, password) => {
    if(username !== "admin") {
        console.log("username salah");
    } else if (password !== "12345") {
        console.log("password salah");
    } else
        console.log("login berhasil")
    
}
    
login("admin", "12345");
