var supabase = window.supabase.createClient('https://lpewoemmwyeavbguoxmw.supabase.co', 'sb_publishable_zHxMzjbov67jtrz6HefnbQ_7hZBD_h1');
console.log("Supabase Initialized:", supabase);

// ==========================================
// 1. REGISTER FUNCTION WITH ROLE
// ==========================================
async function register(event) {
    event.preventDefault();
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var password = document.getElementById("password").value;
    var cpassword = document.getElementById("cpassword").value;
    
    // Get Selected Role (user ya admin)
    var role = document.querySelector('input[name="role"]:checked').value;

    if (!name) {
        alert("Name is required");
        return;
    }

    if (password !== cpassword) {
        alert("Passwords should be identical");
        return;
    }

    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    first_name: name,
                    Phone: phone,
                    role: role // Save role ('admin' or 'user')
                }
            }
        });

        if (error) {
            console.log(error);
            Swal.fire({
                title: 'Error!',
                text: error.message,
                icon: 'error',
                background: '#1a1a2e',
                color: '#fff',
                confirmButtonColor: '#ab47bc'
            });
            return;
        }

        Swal.fire({
            title: 'Success!',
            text: `${name} Registered Successfully as ${role.toUpperCase()}!`,
            icon: 'success',
            background: '#1a1a2e',
            color: '#fff',
            confirmButtonColor: '#ab47bc'
        });

        // Role-based Redirection after Register
        setTimeout(() => {
            if (role === 'admin') {
                window.location.href = "dashboard.html"; // Redirect to admin dashboard
            } else {
                window.location.href = "dashboard.html";
            }
        }, 2000);

    } catch (error) {
        console.log(error);
    }
}

// ==========================================
// 2. LOGIN FUNCTION WITH ROLE CHECK
// ==========================================
async function login(event) {
    event.preventDefault();

    var loginEmail = document.getElementById("loginEmail").value;
    var loginPass = document.getElementById("loginPass").value;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: loginEmail,
            password: loginPass,
        });

        if (error) {
            console.log(error);
            Swal.fire({
                title: 'Error!',
                text: error.message,
                icon: 'error',
                background: '#1a1a2e',
                color: '#fff',
                confirmButtonColor: '#ab47bc'
            });
        } else {
            // Get Role from logged in user metadata
            const userRole = data.user.user_metadata?.role || 'user';

            Swal.fire({
                title: 'Success!',
                text: `Welcome Back (${userRole.toUpperCase()})!`,
                icon: 'success',
                background: '#1a1a2e',
                color: '#fff',
                confirmButtonColor: '#ab47bc'
            });

            // Redirect based on role
            setTimeout(() => {
                if (userRole === 'admin') {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "dashboard.html";
                }
            }, 1500);
        }
    } catch (error) {
        Swal.fire({
            title: 'Error!',
            text: 'Login failed',
            icon: 'error',
            background: '#1a1a2e',
            color: '#fff',
            confirmButtonColor: '#ab47bc'
        });
    }
}

// Global Binding for Modules
window.register = register;
window.login = login;